import { checkKnowledge } from './check-knowledge.mjs';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import Slugger from 'github-slugger';
import { encode } from 'gpt-tokenizer/encoding/o200k_base';
import { toString } from 'mdast-util-to-string';
import gfm from 'remark-gfm';
import parse from 'remark-parse';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';
import { productDocs } from '../src/product-docs.mjs';

const parser = unified().use(parse).use(gfm);
const files = productDocs.flatMap(group => group.items.map(item => item.slug + '.md'));
const workflows = files.filter(file => file.startsWith('workflows/'));
const source = (lang, name) => readFileSync(`src/content/docs/${lang}/${name}`, 'utf8');
for (const lang of ['en', 'zh']) {
  const actual = readdirSync(`src/content/docs/${lang}`, { recursive: true })
    .filter(name => /^(guides|workflows|reference)\/.*\.md$/.test(name));
  assert.deepEqual(actual.sort(), [...files].sort(), lang + ' manual registry');
  const guides = files.filter(file => file.startsWith('guides/') && file !== 'guides/getting-started.md');
  for (const file of workflows) {
    assert(source(lang, 'guides/getting-started.md').includes(`](../${file})`), lang + ' start → ' + file);
    assert(guides.some(guide => source(lang, guide).includes(`](../${file})`)), lang + ' guide → ' + file);
    const body = source(lang, file);
    assert.match(body, /\]\(\.\.\/guides\//);
    assert.match(body, /\]\(\.\/[^)]+\.md\)/);
    for (const key of ['tags', 'workflow']) {
      const field = new RegExp('^' + key + ': .+$', 'm');
      assert.match(body, field);
      assert.equal(body.match(field)[0], source('en', file).match(field)[0], file + ' ' + key);
    }
  }
}
const updates = lang => readdirSync(`src/content/docs/${lang}/updates`).filter(f => f.endsWith('.md')).sort();
assert.deepEqual(updates('en'), updates('zh'));
for (const lang of ['en', 'zh']) {
  const root = `https://kenanlian.github.io/card-workspace/${lang}/`;
  const read = name => readFileSync(`dist/${lang}/${name}`, 'utf8');
  const pages = new Map([...files, ...updates(lang).map(name => 'updates/' + name)].map(name => {
    const route = name.replace(/\.md$/, '/');
    return [new URL(route, root).pathname, read(route + 'index.html')];
  }));
  // Check the website destinations separately from the exported Markdown anchors.
  for (const [path, html] of pages) {
    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const url = new URL(href, new URL(path, root));
      if (!url.href.startsWith(root) || url.href === root) continue;
      if (url.href === root + 'llms-full.txt') {
        assert(read('llms-full.txt').length > 0);
        continue;
      }
      const target = pages.get(url.pathname);
      assert(target, path + ' → ' + href);
      if (url.hash) assert(target.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), path + ' → ' + href);
    }
  }
  const intro = read('guides/introduction/index.html');
  for (const slug of ['guides/query-view', 'guides/multi-card-stream', 'updates/1-7-0', 'updates/1-6-4-to-1-6-9']) {
    assert(intro.includes(`href="/card-workspace/${lang}/${slug}/"`), slug);
  }
  for (const patch of [4, 5, 6, 7, 8, 9]) {
    assert(read('updates/1-6-4-to-1-6-9/index.html').includes('1.6.' + patch + ' ·'));
  }
  const indexes = new Map();
  const links = [];
  const chapters = [];
  for (const name of [...files, 'llms.txt', 'llms-full.txt']) {
    const body = read(name);
    console.log(lang, name, encode(body).length, 'tokens (o200k_base)');
    assert.match(body, /^# /);
    assert.doesNotMatch(body, /knowledge:|cw-doc-shot|\/updates\/|\.webp|^workflow:|^tags:|^description:/m);
    const tree = parser.parse(body);
    const slugger = new Slugger();
    const ids = new Set();
    indexes.set(name, ids);
    visit(tree, node => {
      assert(!['html', 'image'].includes(node.type), `${name}: ${node.type}`);
      if (node.type === 'heading') {
        ids.add(slugger.slug(toString(node)));
        if (name === 'llms-full.txt' && node.depth === 2) chapters.push(toString(node));
      }
      if (node.type === 'link') links.push([name, node.url]);
    });
    if (name.endsWith('.md')) {
      const source = readFileSync(`src/content/docs/${lang}/${name}`, 'utf8');
      assert.equal(body.match(/^##+ /gm)?.length, source.match(/^##+ /gm)?.length, name);
      assert(read('llms.txt').includes(root + name), name);
      assert(read(name.replace(/\.md$/, '/index.html')).includes('cw-doc-actions'));
    }
  }
  assert.deepEqual(chapters, files.map(file => read(file).split('\n')[0].slice(2)));
  for (const [name, url] of links) {
    if (url.startsWith('#')) {
      assert(indexes.get(name).has(decodeURIComponent(url.slice(1))), name + url);
      continue;
    }
    assert.match(url, /^https?:\/\//);
    if (!url.startsWith('https://kenanlian.github.io/')) continue;
    assert(name !== 'llms-full.txt' && url.startsWith(root), url);
    const [path, hash] = url.slice(root.length).split('#');
    const ids = indexes.get(path);
    assert(ids && (!hash || ids.has(decodeURIComponent(hash))), url);
  }
  for (const file of ['llms.txt', 'llms-full.txt']) {
    assert.equal(read(file).split('\n')[0], '# Card Workspace 1.7.0 · ' + (lang === 'zh' ? '简体中文' : 'English'));
  }
  checkKnowledge(lang, read, parser, root);
  const settings = read('reference/settings.md');
  for (const key of ['enhancedTaskEditing', 'autoCreatedDate', 'autoDoneDate']) {
    assert(settings.split('\n').some(line => line.includes(key) && line.includes('false')), key);
  }
  assert(read('guides/query-view.md').includes(lang === 'zh' ? '合并到规则' : 'Merge into rules'));
  assert(read('guides/multi-card-stream.md').includes(lang === 'zh' ? '新建卡片流并关联' : 'New linked card stream'));
  assert(read('guides/browsing-cards.md').includes('![Photo]') || lang === 'zh');
}
