import { getCollection } from 'astro:content';
import { VERSION, homeHref, type Locale } from '../content/site';
import { productDocs, knowledgeGroups } from '../product-docs.mjs';
import { prepareTopics } from './markdown.mjs';

type Topic = {
  slug: string;
  title: string;
  markdown: string;
  chapter: string;
  anchor: string;
  fragment: string;
  excerpt: string;
};

const items = productDocs.flatMap(group => group.items);
const order = knowledgeGroups.flatMap(group => group.ids);
if (new Set(items.map(item => item.slug)).size !== items.length) throw new Error('Duplicate manual topic');
if (new Set(order).size !== order.length || order.length !== items.length ||
    new Set(items.map(item => item.fragment)).size !== items.length ||
    items.some(item => !order.includes(item.fragment))) {
  throw new Error('Each manual topic must appear exactly once in the overview');
}

function overview(locale: Locale, root: string, title: string, topics: Topic[]) {
  const byId = new Map(topics.map(topic => [topic.fragment, topic]));
  return [
    `# ${title}`,
    ...knowledgeGroups.flatMap(group => [
      `## ${group[locale]}`,
      ...group.ids.map(id => {
        const t = byId.get(id)!;
        return `### [${t.title}](${root}${t.slug}.md)\n\n${t.excerpt}`;
      }),
    ]),
    `[${locale === 'zh' ? '完整文档' : 'Complete manual'}](${root}llms-full.txt)\n`,
  ].join('\n\n');
}

export async function manualPaths(extension: 'md' | 'txt') {
  const docs = await getCollection('docs');
  return (['en', 'zh'] as const).flatMap(locale => {
    const root = new URL(homeHref(locale), import.meta.env.SITE).href;
    const title = `Card Workspace ${VERSION} · ${locale === 'zh' ? '简体中文' : 'English'}`;
    const current = docs.filter(d => d.id.startsWith(locale + '/') &&
      /^(guides|workflows|reference)\//.test(d.id.slice(3)));
    const entries = items.map(({ slug, fragment }) => {
      const doc = current.find(d => d.id === locale + '/' + slug);
      if (!doc?.body || !doc.filePath) throw new Error(`Missing manual page: ${locale}/${slug}`);
      return { slug, body: doc.body, filePath: doc.filePath, title: doc.data.title,
        fragment };
    });
    if (current.length !== entries.length) throw new Error(`Unlisted manual page in ${locale}`);
    const topics: Topic[] = prepareTopics(entries, root, title);
    const route = (name: string, body: string) => ({
      params: { document: locale + '/' + name }, props: { body },
    });
    if (extension === 'md') return topics.map(t => route(t.slug, t.markdown));

    const contents = topics.map(t => `- [${t.title}](#${t.anchor})`).join('\n');
    return [
      route('llms', overview(locale, root, title, topics)),
      route('llms-full', [`# ${title}`, contents, ...topics.map(t => t.chapter.trim())].join('\n\n') + '\n'),
    ];
  });
}
