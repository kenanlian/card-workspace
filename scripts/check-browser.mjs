import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { preview } from 'astro';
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
  async function searchManual(lang) {
    await page.locator('site-search [data-open-modal]').click();
    const input = page.locator('site-search input.pagefind-ui__search-input');
    await input.fill(lang === 'zh' ? '每日漫游' : 'Daily wander');
    await page.locator(`.pagefind-ui__result-link[href*="${base}${lang}/guides/card-boxes/"]`).first().waitFor();
    await input.clear();
    await page.keyboard.press('Escape');
    await page.locator('site-search dialog').waitFor({ state: 'hidden' });
  }

  for (const lang of ['en', 'zh']) {
    const path = base + lang + '/';
    await page.goto(origin + path);
    assert.equal(await row.count(), 0);
    await page.locator(`.cw-header__tools a[href="${path}guides/introduction/"]`).click();
    await page.waitForURL(origin + path + 'guides/introduction/');
    await searchManual(lang);
    await page.locator('.sl-markdown-content a[href$="/guides/getting-started/"]').click();
    await page.waitForURL(origin + path + 'guides/getting-started/');
    const canonical = 'https://kenanlian.github.io' + path + 'llms.txt';
    const button = row.locator('button');
    await button.focus();
    await page.keyboard.press('Enter');
    await row.locator('[role=status]').waitFor();
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), canonical);
    const [download] = await Promise.all([page.waitForEvent('download'), row.locator('a').click()]);
    assert.equal(download.suggestedFilename(), `card-workspace-${lang}-full.txt`);
    assert.deepEqual(await readFile(await download.path()), await readFile(`dist/${lang}/llms-full.txt`));
    for (const name of ['llms.txt', 'guides/card-boxes.md', 'workflows/review-related-notes.md']) {
      const response = await context.request.get(origin + path + name);
      assert.equal(response.status(), 200);
      assert.deepEqual(await response.body(), await readFile(`dist/${lang}/${name}`));
    }
    const theme = await page.locator('html').getAttribute('data-theme');
    await page.locator('.cw-theme').click();
    assert.notEqual(await page.locator('html').getAttribute('data-theme'), theme);
    assert(await row.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
    await page.locator('.sl-markdown-content a[href$="/guides/card-boxes/"]').first().click();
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
    console.log(lang, 'copy, download bytes, endpoints, theme, homepage entry, navigation and localized search checked');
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
