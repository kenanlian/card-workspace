import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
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
for (const lang of ['en', 'zh']) {
  const root = `https://kenanlian.github.io/card-workspace/${lang}/`;
  const read = name => readFileSync(`dist/${lang}/${name}`, 'utf8');
  const indexes = new Map();
  const links = [];
  const chapters = [];
  for (const name of [...files, 'llms.txt', 'llms-full.txt']) {
    const body = read(name);
    console.log(lang, name, encode(body).length, 'tokens (o200k_base)');
    assert.match(body, /^# /);
    assert.doesNotMatch(body, /cw-doc-shot|\/updates\/|\.webp|^workflow:|^tags:|^description:/m);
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
    for (const term of lang === 'zh'
      ? ['手动加入', '反链', '快照', '每日漫游', '属性分组', '午夜']
      : ['manual', 'backlinks', 'snapshot', 'daily wander', 'property grouping', 'midnight']) {
      assert(read(file).toLowerCase().includes(term), file + ' missing ' + term);
    }
  }
  assert(read('reference/settings.md').includes('|'));
  assert(read('guides/browsing-cards.md').includes('![Photo]') || lang === 'zh');
}
