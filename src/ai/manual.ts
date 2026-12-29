import { getCollection } from 'astro:content';
import { VERSION, homeHref, type Locale } from '../content/site';
import { productDocs } from '../product-docs.mjs';
import { prepareTopics } from './markdown.mjs';

type Topic = {
  slug: string;
  title: string;
  description: string;
  markdown: string;
  chapter: string;
  anchor: string;
  lead: string;
};

const slugs = productDocs.flatMap(group => group.items.map(item => item.slug));
if (new Set(slugs).size !== slugs.length) throw new Error('Duplicate manual topic');

function overview(locale: Locale, root: string, title: string, topics: Topic[]) {
  const zh = locale === 'zh';
  const bySlug = new Map(topics.map(topic => [topic.slug, topic]));
  const intro = bySlug.get('guides/introduction')!;
  const conceptsTitle = zh ? '核心概念' : 'How the pieces fit together';
  const concepts = intro.markdown.split(/^## /m).find(section => section.startsWith(conceptsTitle + '\n'));
  if (!concepts) throw new Error(`Missing introduction section: ${conceptsTitle}`);
  const summaries = (selected: Topic[]) => selected.map(t => `### ${t.title}\n\n${t.lead}`);
  const links = topics.map(t => `- [${t.title}](${root}${t.slug}.md) — ${t.description}`);
  return [
    `# ${title}`, intro.lead, `## ${concepts.trim()}`,
    zh ? '## 按目标选择工作流' : '## Choose a workflow',
    ...summaries(topics.filter(t => t.slug.startsWith('workflows/'))),
    zh ? '## 功能联动与限制' : '## How features work together and where they differ',
    ...summaries(['quick-input-and-templates', 'multi-card-stream', 'query-view', 'linked-notes', 'property-filters', 'card-boxes',
      'browsing-cards', 'task-view', 'writing-and-organizing', 'mobile'].map(id => bySlug.get('guides/' + id)!)),
    ...summaries([bySlug.get('reference/limits-and-privacy')!]),
    zh ? '## 按需阅读' : '## Read by topic', links.join('\n'),
    `[${zh ? '完整文档' : 'Complete manual'}](${root}llms-full.txt)\n`,
  ].join('\n\n');
}

export async function manualPaths(extension: 'md' | 'txt') {
  const docs = await getCollection('docs');
  return (['en', 'zh'] as const).flatMap(locale => {
    const root = new URL(homeHref(locale), import.meta.env.SITE).href;
    const title = `Card Workspace ${VERSION} · ${locale === 'zh' ? '简体中文' : 'English'}`;
    const current = docs.filter(d => d.id.startsWith(locale + '/') &&
      /^(guides|workflows|reference)\//.test(d.id.slice(3)));
    const entries = slugs.map(slug => {
      const doc = current.find(d => d.id === locale + '/' + slug);
      if (!doc?.body || !doc.filePath) throw new Error(`Missing manual page: ${locale}/${slug}`);
      return { slug, body: doc.body, filePath: doc.filePath, title: doc.data.title,
        description: doc.data.description };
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
