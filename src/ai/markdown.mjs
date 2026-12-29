import GithubSlugger from 'github-slugger';
import { toString } from 'mdast-util-to-string';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkStringify from 'remark-stringify';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';
import { resolveDocLink } from '../remark-obsidian-links.mjs';

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm, { tablePipeAlign: false })
  .use(remarkStringify, { bullet: '-', listItemIndent: 'one' });

// Keep references to the original nodes so overview and topic links are
// resolved together. Match only standalone comments, never text inside code.
function knowledgeNodes(tree, entry) {
  const nodes = [];
  let state = 'before';
  const fail = () => {
    throw new Error(`Expected one nonempty knowledge:${entry.fragment} pair in ${entry.filePath}`);
  };
  visit(tree, 'html', (node, index, parent) => {
    if (/^<!--\s*\/?knowledge:/.test(node.value) && parent !== tree) fail();
  });
  for (const node of tree.children) {
    if (node.type === 'html' && /^<!--\s*\/?knowledge:/.test(node.value)) {
      if (state === 'before' && node.value === `<!-- knowledge:${entry.fragment} -->`) state = 'inside';
      else if (state === 'inside' && node.value === `<!-- /knowledge:${entry.fragment} -->`) state = 'after';
      else fail();
    } else if (state === 'inside') {
      if (!['paragraph', 'list', 'table'].includes(node.type)) fail();
      nodes.push(node);
    }
  }
  if (state !== 'after' || !nodes.length) fail();
  return nodes;
}

function parseTopic(entry) {
  const tree = processor.parse(entry.body);
  const excerptNodes = knowledgeNodes(tree, entry);
  // CommonMark splits each screenshot into HTML blocks and two image paragraphs.
  // Work on parsed nodes so literal HTML and image examples in code stay intact.
  visit(tree, (node) => {
    if (!node.children) return;
    node.children = node.children.flatMap((child) => {
      if (child.type === 'image' || child.type === 'imageReference') return [];
      if (child.type !== 'html') return [child];
      const caption = child.value.match(/<figcaption>([\s\S]+?)<\/figcaption>/i);
      return caption ? [{ type: 'paragraph', children: [{ type: 'text', value: caption[1] }] }] : [];
    });
  });

  tree.children = tree.children.filter((node) => {
    if (node.type !== 'paragraph') return true;
    if (!toString(node).trim()) return false;
    // Release history is linked in its own paragraph on the introduction page.
    return !node.children.some((child) =>
      child.type === 'link' && child.url.startsWith('../updates/'));
  });

  if (excerptNodes.some(node => !tree.children.includes(node) || !toString(node).trim())) {
    throw new Error(`Empty or excluded knowledge in ${entry.filePath}`);
  }
  tree.children.unshift({ type: 'heading', depth: 1, children: [{ type: 'text', value: entry.title }] });
  return { tree, excerptNodes };
}

export function prepareTopics(entries, root, bundleTitle) {
  const locale = new URL(root).pathname.split('/').at(-2);
  const bundle = new GithubSlugger();
  if (bundleTitle) bundle.slug(bundleTitle);

  // Index every heading before rewriting forward links. The same section ID can
  // refer to different headings in separate topics, but only one in the bundle.
  const topics = new Map();
  for (const entry of entries) {
    const { tree, excerptNodes } = parseTopic(entry);
    const page = new GithubSlugger();
    const anchors = new Map();
    visit(tree, 'heading', (heading) => {
      const text = toString(heading);
      anchors.set(page.slug(text), bundle.slug(text));
    });
    const anchor = anchors.values().next().value;
    topics.set(`${locale}/${entry.slug}`, { entry, tree, excerptNodes, anchors, anchor });
  }

  return Array.from(topics.values(), (topic) => {
    const { entry, tree, excerptNodes, anchor } = topic;
    const offlineLinks = new Map();
    visit(tree, ['link', 'definition'], (node) => {
      if (/^[a-z][a-z\d+.-]*:/i.test(node.url)) return;
      const link = node.url.startsWith('#')
        ? { slug: `${locale}/${entry.slug}`, query: '', hash: node.url }
        : resolveDocLink(node.url, entry.filePath);
      const target = link && topics.get(link.slug);
      if (!target) throw new Error(`Unknown topic in ${entry.filePath}: ${node.url}`);

      const fragment = decodeURIComponent(link.hash.slice(1));
      const id = fragment ? target.anchors.get(fragment) : target.anchor;
      if (!id) throw new Error(`Unknown heading in ${entry.filePath}: ${node.url}`);

      const url = new URL(`${target.entry.slug}.md`, root);
      node.url = `${url.href}${link.query}${link.hash}`;
      offlineLinks.set(node, `#${id}`);
    });

    const markdown = processor.stringify(tree);
    const excerpt = processor.stringify({ type: 'root', children: excerptNodes }).trim();
    for (const [node, destination] of offlineLinks) node.url = destination;
    visit(tree, 'heading', (heading) => {
      heading.depth = Math.min(heading.depth + 1, 6);
    });
    return { ...entry, markdown, excerpt, chapter: processor.stringify(tree), anchor };
  });
}
