import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { preview } from 'astro';
import { productDocs } from '../src/product-docs.mjs';
import { chromium } from 'playwright';

const server = await preview({ server: { host: '127.0.0.1', port: 4397 } });
const origin = 'http://127.0.0.1:' + server.port;
const base = '/card-workspace/';
let browser;
try {
  browser = await chromium.launch();
  const context = await browser.newContext({ permissions: ['clipboard-write', 'clipboard-read'] });
  await context.route('**/*', route => new URL(route.request().url()).origin === origin
    ? route.continue() : route.abort());
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const row = page.locator('cw-doc-actions');
  async function searchManual(lang, topic = 'card-boxes') {
    const terms = {
      'manage-tasks': { en: 'scattered tasks', zh: '集中处理待办' },
      'card-boxes': { en: 'Daily wander', zh: '每日漫游' },
      'query-view': { en: 'Query view', zh: '查询视图' },
      'multi-card-stream': { en: 'New linked card stream', zh: '新建卡片流并关联' },
    };
    await page.locator('site-search [data-open-modal]').click();
    const input = page.locator('site-search input.pagefind-ui__search-input');
    await input.fill(terms[topic][lang]);
    const section = topic === 'manage-tasks' ? 'workflows' : 'guides';
    const path = `${base}${lang}/${section}/${topic}/`;
    const result = page.locator(`.pagefind-ui__result-link[href*="${path}"]`).first();
    await result.waitFor();
    if (topic !== 'card-boxes') {
      await result.click();
      await page.waitForURL(url => url.pathname === path);
      await row.waitFor();
      assert(await row.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
      return;
    }
    await input.clear();
    await page.keyboard.press('Escape');
    await page.locator('site-search dialog').waitFor({ state: 'hidden' });
  }

  for (const lang of ['en', 'zh']) {
    const path = base + lang + '/';
    await page.goto(origin + path);
    assert.equal(await page.locator('.cw-footer a[title]').getAttribute('href'),
      'https://github.com/kenanlian/obsidian-card-workspace/releases/tag/1.7.0');
    assert.equal(await row.count(), 0);
    await page.locator(`.cw-header__tools a[href="${path}guides/introduction/"]`).click();
    await page.waitForURL(origin + path + 'guides/introduction/');
    for (const slug of ['guides/multi-card-stream', 'guides/query-view', 'updates/1-7-0', 'updates/1-6-4-to-1-6-9']) {
      assert.equal(await page.locator(`#starlight__sidebar a[href="${path}${slug}/"]`).count(), 1, slug);
    }
    const sidebar = page.locator('#starlight__sidebar');
    for (const slug of ['guides/writing-and-organizing', 'guides/introduction']) {
      const menu = page.locator('button[aria-controls="starlight__sidebar"][aria-expanded="false"]');
      if (await menu.isVisible()) await menu.click();
      await sidebar.locator(`a[href="${path}${slug}/"]`).click();
      await page.waitForURL(origin + path + slug + '/');
      const content = page.locator('.sl-markdown-content');
      assert(!(await content.innerText()).includes('knowledge:'));
      if (slug.endsWith('organizing')) await content.locator('table').first().waitFor();
    }
    await searchManual(lang);
    await page.locator('.sl-markdown-content a[href$="/guides/getting-started/"]').click();
    await page.waitForURL(origin + path + 'guides/getting-started/');
    const workflows = productDocs.flatMap(group => group.items)
      .map(item => item.slug).filter(slug => slug.startsWith('workflows/'));
    const content = page.locator('.sl-markdown-content');
    for (const slug of workflows) {
      assert.equal(await sidebar.locator(`a[href="${path}${slug}/"]`).count(), 1, slug);
      await content.locator(`a[href="${path}${slug}/"]`).waitFor({ state: 'attached' });
    }
    async function follow(slug) {
      await content.locator(`a[href*="${path}${slug}/"]`).first().click();
      await page.waitForURL(url => url.pathname === path + slug + '/');
      await row.waitFor();
    }
    await follow('workflows/review-related-notes');
    const comparison = content.locator('p').filter({ has: page.locator('a[href$="/guides/multi-card-stream/"]') });
    assert.match(await comparison.innerText(), lang === 'zh'
      ? /新建卡片流并关联.*同一窗格.*共享来源.*任务搜索.*独立/
      : /New linked card stream.*one pane.*share the source.*task search.*independent/i);
    assert.match(await content.locator('p').filter({ hasText: lang === 'zh' ? '独立流' : 'independent streams' }).innerText(),
      lang === 'zh' ? /独立流.*实时反链.*精选盒/ : /independent streams.*live backlinks.*curated box/);
    await follow('guides/multi-card-stream');
    await follow('workflows/dynamic-workspace');
    await follow('guides/query-view');
    await content.locator('table').filter({ hasText: 'followup' }).waitFor();
    await follow('guides/task-view');
    await follow('workflows/manage-tasks');
    await follow('guides/task-view');
    await follow('reference/settings');
    await searchManual(lang, 'manage-tasks');
    const canonical = 'https://kenanlian.github.io' + path + 'llms.txt';
    const button = row.locator('button');
    await button.focus();
    await page.keyboard.press('Enter');
    await row.locator('[role=status]').waitFor();
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), canonical);
    const [download] = await Promise.all([page.waitForEvent('download'), row.locator('a').click()]);
    assert.equal(download.suggestedFilename(), `card-workspace-${lang}-full.txt`);
    assert.deepEqual(await readFile(await download.path()), await readFile(`dist/${lang}/llms-full.txt`));
    for (const name of ['llms.txt', 'guides/card-boxes.md', ...workflows.map(slug => slug + '.md'),
      'guides/query-view.md', 'guides/multi-card-stream.md', 'guides/writing-and-organizing.md']) {
      const response = await context.request.get(origin + path + name);
      assert.equal(response.status(), 200);
      assert.deepEqual(await response.body(), await readFile(`dist/${lang}/${name}`));
    }
    const theme = await page.locator('html').getAttribute('data-theme');
    await page.locator('.cw-theme').click();
    assert.notEqual(await page.locator('html').getAttribute('data-theme'), theme);
    assert(await row.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
    await follow('guides/task-view');
    await follow('workflows/manage-tasks');
    const opener = page.locator('button[aria-controls="starlight__sidebar"][aria-expanded="false"]');
    if (await opener.isVisible()) await opener.click();
    await sidebar.locator(`a[href="${path}guides/getting-started/"]`).click();
    await follow('guides/card-boxes');
    await page.waitForURL('**/guides/card-boxes/');
    await row.locator('button').click();
    await row.locator('[role=status]').waitFor();
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), canonical);
    await searchManual(lang);
    if (lang === 'en') {
      await page.setViewportSize({ width: 375, height: 810 });
      await page.locator('.cw-lang summary').click();
      await page.locator('.cw-lang a[hreflang="zh-CN"]').click();
      await page.waitForURL('**/zh/guides/card-boxes/');
      await searchManual('zh');
      await row.locator('button').click();
      await row.locator('[role=status]').waitFor();
      assert.equal(await page.evaluate(() => navigator.clipboard.readText()),
        'https://kenanlian.github.io/card-workspace/zh/llms.txt');
    }
    await page.setViewportSize({ width: 1280, height: 850 });
    if (lang === 'en') {
      await page.locator('.cw-lang summary').click();
      await page.locator('.cw-lang a[hreflang="en"]').click();
      await page.waitForURL('**/en/guides/card-boxes/');
    }
    await searchManual(lang, 'query-view');
    await page.setViewportSize({ width: 375, height: 810 });
    await searchManual(lang, 'manage-tasks');
    await searchManual(lang, 'multi-card-stream');
    await row.locator('button').click();
    await row.locator('[role=status]').waitFor();
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), canonical);
    console.log(lang, 'copy, download bytes, endpoints, theme, homepage entry, navigation and localized search including queries and streams checked');
  }
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await row.locator('button').click();
  await row.locator('input').waitFor();
  assert(await row.locator('input').evaluate(i => i.selectionEnd === i.value.length && i.selectionStart === 0));
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  await server.stop();
}
