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

function parseTopic(entry) {
  const tree = processor.parse(entry.body);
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

  const paragraphs = [];
  for (const node of tree.children) {
    if (node.type === 'heading' && node.depth === 2) break;
    if (node.type === 'paragraph') paragraphs.push(toString(node));
  }
  const lead = paragraphs.map(p => p.replace(/\s+/g, ' ').trim()).join('\n\n');
  tree.children.unshift({ type: 'heading', depth: 1, children: [{ type: 'text', value: entry.title }] });
  return { tree, lead };
}

export function prepareTopics(entries, root, bundleTitle) {
  const locale = new URL(root).pathname.split('/').at(-2);
  const bundle = new GithubSlugger();
  if (bundleTitle) bundle.slug(bundleTitle);

  // Index every heading before rewriting forward links. The same section ID can
  // refer to different headings in separate topics, but only one in the bundle.
  const topics = new Map();
  for (const entry of entries) {
    const { tree, lead } = parseTopic(entry);
    const page = new GithubSlugger();
    const anchors = new Map();
    visit(tree, 'heading', (heading) => {
      const text = toString(heading);
      anchors.set(page.slug(text), bundle.slug(text));
    });
    const anchor = anchors.values().next().value;
    topics.set(`${locale}/${entry.slug}`, { entry, tree, lead, anchors, anchor });
  }

  return Array.from(topics.values(), (topic) => {
    const { entry, tree, lead, anchor } = topic;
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
    for (const [node, destination] of offlineLinks) node.url = destination;
    visit(tree, 'heading', (heading) => {
      heading.depth = Math.min(heading.depth + 1, 6);
    });
    return { ...entry, markdown, lead, chapter: processor.stringify(tree), anchor };
  });
}
