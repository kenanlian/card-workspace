import assert from 'node:assert/strict';
import { toString } from 'mdast-util-to-string';
import { prepareTopics } from '../src/ai/markdown.mjs';
import { knowledgeGroups, productDocs } from '../src/product-docs.mjs';

const items = productDocs.flatMap(group => group.items);
const order = knowledgeGroups.flatMap(group => group.ids);

// Exercise the real parser without writing invalid pages to the content tree.
const root = 'https://kenanlian.github.io/card-workspace/en/';
const wrap = text => `<!-- knowledge:model -->\n\n${text}\n\n<!-- /knowledge:model -->`;
const render = body => prepareTopics([{
  body, fragment: 'model', slug: 'guides/introduction', title: 'Introduction',
  filePath: 'src/content/docs/en/guides/introduction.md',
}], root, 'Manual')[0];
for (const body of ['', wrap(''), wrap('a') + '\n\n' + wrap('b'), wrap('a').replace('/knowledge:model', '/knowledge:other'),
  '## Heading' + wrap('a'), wrap('a').replaceAll(':model', ':other')]) {
  assert.throws(() => render(body), /knowledge:/);
}
assert.throws(() => render(wrap('[broken](#missing)')), /Unknown heading/);
assert.throws(() => render(wrap('[broken](.\/absent.md)')), /does not exist/);
const sample = render('Lead\n\n## Renamed\n\n' + wrap('[read](#renamed)\n\n- one\n- two'));
assert.equal(sample.excerpt, `[read](${root}guides/introduction.md#renamed)\n\n- one\n- two`);
assert(sample.chapter.includes('[read](#renamed)'));

// Each decision must be explained together under its own deep link. These
// checks supplement editorial review, not a list of terms anywhere in the file.
const decisions = [
  ['ideas', /快速输入.*同名.*追加.*正文.*保留原属性/, /quick input.*same title.*append.*body.*properties stay intact/i],
  ['draft', /嵌入.*最新.*复制.*章节.*不会随原文更新/, /embed.*updates.*copy.*section.*unchanged/i],
  ['todo', /来源文件.*任务视图.*未完成.*已逾期.*无截止日期.*原笔记.*\[x\]/, /source files.*incomplete.*task view.*overdue.*no due date.*\[x\].*original line/i],
  ['followup', /卡片盒.*规则.*更新成员.*未来 N 天.*过期.*未填.*为空.*最近 N 天.*任一/, /card box.*rules.*membership.*next N days.*past.*missing.*is empty.*last N days.*any/i],
  ['organize', /不移动文件.*卡片盒.*自动加入.*手动加入/, /without moving files.*card box.*join automatically.*by hand/i],
  ['boxes', /OR.*临时筛选.*AND.*隐藏手动成员/, /OR.*[Tt]emporary filters.*AND.*hide manual members/],
  ['boxes', /手动成员.*抽卡.*忽略临时筛选/, /manual members.*draws.*ignore temporary filters/i],
  ['write', /编辑器只插入起拖.*嵌入.*仅 Markdown.*章节/, /editor inserts only.*embeds.*only markdown.*section/i],
  ['write', /文件夹会移动文件.*卡片盒只添加成员.*可见的已选.*追加列表项.*替换整个列表/, /folder to move files.*add members without moving.*visible selected.*appends a list item.*replaces the entire list/i],
  ['streams', /桌面.*独立流.*实时反链.*精选盒/, /desktop.*independent stream.*live backlinks.*curated box/i],
  ['streams', /关联.*查询视图.*任务视图.*同一窗格.*共享.*文件筛选.*全文搜索词.*任务搜索.*独立/, /query view.*task view.*linked.*one pane.*share.*file filters.*full-text keywords.*own view.*task search/i],
  ['query', /全文搜索和任务筛选之前.*任务搜索.*为空.*没有复选框任务/, /before full-text search and task filters.*task search.*empty.*no checkbox tasks/i],
  ['tasks', /小写.*算完成.*完成日期默认关闭/, /lowercase.*counts as complete.*completion dates default to off/i],
  ['links', /反链.*随链接更新.*只读.*可见卡片.*手动成员.*快照/, /backlinks.*update as links change.*read-only.*visible cards.*manual members.*snapshot/i],
  ['review', /每日漫游.*忽略临时筛选.*午夜不会自动换组.*不能抽下一组.*恢复原组/, /daily wander.*ignore temporary filters.*midnight.*disables the next draw.*restore your group/i],
  ['capture', /必需标签.*跳过任选和排除.*盒子规则.*手动加入.*上次浏览的文件夹/, /required tags.*optional and excluded.*never membership rules.*manual member.*last folder/i],
  ['state', /同步服务是否包含插件设置.*按设备保存.*桌面恢复工作区.*不跨会话.*上次的文件夹/, /sync service includes plugin settings.*each device.*workspace restoration.*expire.*last folder/i],
];

export function checkKnowledge(lang, read, parser, base) {
  const overview = read('llms.txt');
  const sections = overview.split(/^### /m).slice(1);
  assert.equal(sections.length, order.length);
  const byId = new Map();
  const plain = text => toString(parser.parse(text)).replace(/\s+/g, ' ');
  for (const [i, id] of order.entries()) {
    const { slug } = items.find(item => item.fragment === id);
    const file = slug + '.md';
    const [heading, ...lines] = sections[i].split('\n');
    assert(heading.endsWith('](' + base + file + ')'), heading);
    const excerpt = lines.join('\n').split(/^## |^\[(?:完整文档|Complete manual)\]/m)[0].trim();
    assert(excerpt && read(file).includes(excerpt), lang + ' source mismatch: ' + id);
    byId.set(id, plain(excerpt));
  }
  for (const [id, zh, en] of decisions) {
    assert.match(byId.get(id), lang === 'zh' ? zh : en, lang + ' decision: ' + id);
  }
  // Compare every chapter, including the end of long settings references.
  const chapters = read('llms-full.txt').split(/^## /m).slice(1);
  for (const [i, item] of items.entries()) {
    assert.equal(plain('## ' + chapters[i]), plain(read(item.slug + '.md')), item.slug);
  }
  console.log(lang, 'verified', order.length, 'topic excerpts and full chapters,', decisions.length, 'decision checks');
}
