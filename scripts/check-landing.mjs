// Run against a production build. Set CW_EVIDENCE to a directory to also save
// screenshots and a JSON report. All interactions use disposable browser data.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { preview } from 'astro';
import { chromium } from 'playwright';
import sharp from 'sharp';

const evidence = process.env.CW_EVIDENCE;
if (evidence) await mkdir(evidence, { recursive: true });
const scenes = ['filter', 'links', 'box', 'multi'];
const details = ['capture', 'search', 'tasks', 'bulk', 'inline', 'mobile'];
const styles = ['default', 'outline', 'list', 'flat', 'accent-bar'].map(name => 'style-' + name);
const hidden = ['real', ...styles, ...scenes.slice(0, -1), ...details.slice(1)];
const base = '/card-workspace/';
const server = await preview({ server: { host: '127.0.0.1', port: 4402 }, logLevel: 'error' });
const origin = 'http://127.0.0.1:' + server.port;
const reports = [];
let browser;

async function resources(page) {
  // Encoded body sizes include the document, exclude headers, and are measured
  // on the local Astro preview. They are not estimates of GitHub Pages traffic.
  return page.evaluate(() => {
    const requests = [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')]
      .filter(entry => entry.name.startsWith(location.origin + '/'))
      .map(entry => ({ path: new URL(entry.name).pathname, bytes: entry.encodedBodySize }));
    const media = requests.filter(r => /\.(webp|avif|svg|png|jpe?g|gif|mp4|webm)$/i.test(r.path));
    const bytes = items => items.reduce((sum, item) => sum + item.bytes, 0);
    return { count: requests.length, bytes: bytes(requests), mediaCount: media.length, mediaBytes: bytes(media), media };
  });
}

async function layout(page, label) {
  const result = await page.evaluate(() => {
    const root = document.documentElement;
    const controls = document.querySelectorAll('.cw-page :is(a[href],button,summary,input,textarea):not(.cw-skip)');
    const clipped = [];
    let visible = 0;
    for (const control of controls) {
      const rect = control.getBoundingClientRect();
      if (!rect.width || !rect.height || !control.checkVisibility()) continue;
      visible++;
      if (rect.left >= -1 && rect.right <= root.clientWidth + 1) continue;
      // Horizontally scrollable strips can expose more controls on swipe.
      let parent = control.parentElement;
      while (parent && !['auto', 'scroll'].includes(getComputedStyle(parent).overflowX)) parent = parent.parentElement;
      if (!parent || parent.scrollWidth <= parent.clientWidth) clipped.push(control.outerHTML.slice(0, 90));
    }
    return { width: root.clientWidth, scrollWidth: root.scrollWidth, height: root.scrollHeight, visible, clipped };
  });
  assert(result.scrollWidth <= result.width + 1, label + ' overflow ' + result.scrollWidth);
  assert.deepEqual(result.clipped, [], label + ' offscreen controls ' + result.clipped.join(', '));
  return result;
}

// Hold the first selection in each group so a fast local server cannot hide
// an empty frame. Also exercise late responses and a failed selection/retry.
async function checkSwitches(lang, mobile) {
  const page = await browser.newPage({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 960 },
    deviceScaleFactor: mobile ? 3 : 1, isMobile: mobile, hasTouch: mobile,
    reducedMotion: mobile ? 'reduce' : 'no-preference',
  });
  page.setDefaultTimeout(5000);
  const requests = [];
  const gates = new Map(['filter', 'search', 'box', 'bulk'].map(key => [key, Promise.withResolvers()]));
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    requests.push(url.pathname);
    const key = url.pathname.split('/').pop().split('.')[0];
    const gate = gates.get(key);
    if (gate) {
      gates.delete(key);
      if (await gate.promise === 'fail') return route.abort();
    }
    await route.continue();
  });
  const controls = new Map(gates);
  try {
    await page.goto(origin + base + lang + '/');
    const originals = Object.values(JSON.parse(await page.locator('#cw-zoom').getAttribute('data-originals')));
    const requested = key => requests.some(path => path.includes('/' + key + '.'));
    for (const [group, keys, initial, slow, fast, failed] of [
      ['scene', scenes, 'multi', 'filter', 'links', 'box'],
      ['detail', details, 'capture', 'search', 'tasks', 'bulk'],
    ]) {
      const panel = page.locator('#cw-' + group);
      const select = async key => {
        const button = page.locator(`[data-show="${key}"]`);
        if (mobile) await button.tap();
        else await button.click();
        assert.equal(await button.getAttribute('aria-pressed'), 'true');
      };
      const ready = async key => {
        await panel.locator(`[data-zoom="${key}"] img`).evaluate(img => img.decode());
        assert.equal(await panel.getAttribute('data-panel'), key);
        assert.equal(await page.locator(`[data-gallery="${group}"] [aria-pressed=true]`).getAttribute('data-show'), key);
      };
      const upcoming = keys.filter(key => !requested(key)).map(key =>
        page.waitForRequest(request => request.url().includes('/' + key + '.')));
      await panel.scrollIntoViewIfNeeded();
      await Promise.all(upcoming);
      await ready(initial);
      if (group === 'scene') assert(!details.slice(1).some(requested), 'premature detail preload');
      await panel.evaluate(el => {
        window.fades = [];
        new MutationObserver(() => {
          const animations = el.getAnimations({ subtree: true }).filter(a =>
            a.effect.target.matches('.zoom') && a.effect.getKeyframes().some(frame => 'opacity' in frame));
          window.fades.push(animations.map(a => a.effect.getTiming().duration));
        }).observe(el, { attributes: true, attributeFilter: ['data-panel'] });
      });
      const copy = await panel.innerText();
      await select(slow);
      assert.equal(await panel.getAttribute('data-panel'), initial, 'keep current panel until decoded');
      assert.equal(await panel.innerText(), copy);
      assert.equal(await panel.locator('[data-zoom]').getAttribute('data-zoom'), initial);
      await select(fast);
      await ready(fast);
      const late = page.waitForResponse(response => response.url().includes('/' + slow + '.'));
      controls.get(slow).resolve();
      await (await late).finished();
      await panel.evaluate(el => Promise.all(el.getAnimations({ subtree: true }).map(a => a.finished)));
      await ready(fast);
      await select(failed);
      controls.get(failed).resolve('fail');
      await page.locator(`[data-show="${fast}"][aria-pressed=true]`).waitFor();
      await ready(fast);
      await select(failed);
      await ready(failed);
      for (const key of keys) {
        await select(key);
        await ready(key);
      }
      const fades = await page.evaluate(() => window.fades);
      assert(fades.length >= keys.length);
      for (const durations of fades) assert.deepEqual(durations, mobile ? [] : [150]);
    }
    assert(!originals.some(item => requests.includes(item.src)), 'eager zoom master');
  } finally {
    for (const gate of controls.values()) gate.resolve();
    await page.close();
  }
}

async function check(lang, width, height, dpr = 1) {
  const touch = width < 600;
  const desktop = width === 1440 && dpr === 1;
  const prefix = lang + '-' + width + 'x' + dpr;
  const report = { lang, width, height, dpr, touch, layouts: {}, images: [], screenshots: [], errors: [] };
  const context = await browser.newContext({
    viewport: { width, height }, deviceScaleFactor: dpr, hasTouch: touch, isMobile: touch,
    colorScheme: 'light', reducedMotion: width === 1280 ? 'no-preference' : 'reduce', serviceWorkers: 'block',
  });
  await context.route('**/*', route => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.origin !== origin || req.method() !== 'GET') {
      report.errors.push('blocked nonlocal or non-GET request');
      return route.abort();
    }
    if (/\.(mp4|webm|gif)$/i.test(url.pathname)) report.errors.push('unexpected video ' + url.pathname);
    return route.continue();
  });
  await context.routeWebSocket(/.*/, socket => {
    report.errors.push('unexpected socket');
    socket.close();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  page.on('pageerror', error => report.errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') report.errors.push(message.text()); });
  page.on('response', response => {
    if (response.status() >= 400) report.errors.push(response.status() + ' ' + new URL(response.url()).pathname);
  });
  const find = selector => page.locator(selector);
  const act = selector => touch ? find(selector).tap() : find(selector).click();
  const choose = async (name, value) => {
    const selector = `button[data-${name}="${value}"]`;
    await act(selector);
    if (name === 'scene' || name === 'detail') {
      const key = await find(selector).getAttribute('data-show');
      await find(`#cw-${name}[data-panel="${key}"]`).waitFor();
    }
    assert.equal(await find(selector).getAttribute('aria-pressed'), 'true', selector);
  };
  const escape = async (opener, dialog) => {
    await page.keyboard.press('Escape');
    await find(dialog).waitFor({ state: 'hidden' });
    await find(opener + ':focus').waitFor();
  };
  const shot = async (name, target = page, options = {}) => {
    if (!evidence) return;
    const file = prefix + '-' + name + '.png';
    await target.screenshot({ path: join(evidence, file), animations: 'disabled', ...options });
    report.screenshots.push(file);
  };

  async function overview(theme) {
    await find(`html[data-theme="${theme}"] .cw-page`).waitFor();
    report.layouts[theme] = await layout(page, prefix + '-' + theme);
    assert.equal(report.layouts[theme].width, width);
    for (const selector of ['.cw-theme', '.cw-switch', '.cw-docs', '#try', '#new', '[data-mode="real"]',
      '.feed button[data-note]', '.compare input', '[data-scene]', '.startnote', '#lookReal', '[data-detail]']) {
      assert(await find(selector).first().isVisible(), prefix + ' missing ' + selector);
    }
    if (!evidence) return;
    await shot(theme + '-hero');
    if (dpr === 1 && [1440, 390].includes(width)) {
      // Scroll into the lazy sections before capturing. Do not modify loading
      // attributes or expose hidden panels to the browser.
      await find('.compare img, #cw-scene img, #cw-detail img').evaluateAll(async images => {
        const paint = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        for (const img of images) {
          img.closest('section').scrollIntoView({ behavior: 'instant', block: 'center' });
          await img.decode();
          await paint();
        }
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
        await paint();
        window.scrollTo({ top: 0, behavior: 'instant' });
        await document.fonts.ready;
        await paint();
      });
      await shot(theme + '-full', page, { fullPage: true });
    }
  }

  async function inspectImage(key, selector) {
    const img = find(selector);
    const info = await img.evaluate(async el => {
      await el.decode();
      return {
        path: new URL(el.currentSrc).pathname, alt: el.alt, width: el.getBoundingClientRect().width,
        naturalWidth: el.naturalWidth,
      };
    });
    assert(info.alt.trim() && info.width > 0 && info.naturalWidth > 0, 'invalid image ' + key);
    assert(info.path.startsWith(base) && info.path.includes('/' + key + '.'), key + ' ' + info.path);
    // naturalWidth on a srcset image reports CSS pixels, not the size of the
    // selected file. Check the bytes the local server actually delivered.
    const metadata = await sharp(join('dist', info.path.slice(base.length))).metadata();
    info.encodedWidth = metadata.width;
    info.encodedHeight = metadata.height;
    assert(info.encodedWidth + 1 >= info.width * dpr, 'undersized ' + info.path);
    return info;
  }

  async function zoom(key) {
    const opener = `button[data-zoom="${key}"]`;
    const image = { key };
    await find(opener).scrollIntoViewIfNeeded();
    if (key === 'cards' || key === 'explorer') image.preview = await inspectImage(key, `.compare img[src*="/${key}."]`);
    else if (!styles.includes(key)) image.preview = await inspectImage(key, opener + ' img');
    if (touch) await act(opener);
    else await find(opener).press('Enter');
    const dialog = '#cw-zoom[open]';
    await find(dialog).waitFor();
    image.zoom = await inspectImage(key, dialog + ' img');
    const original = JSON.parse(await find(dialog).getAttribute('data-originals'))[key];
    assert.equal(image.zoom.path, original.src);
    assert.equal(image.zoom.naturalWidth, original.width);
    if (scenes.includes(key) || key === 'real') {
      assert(original.width >= 2520 && original.height >= 1480, 'low-resolution desktop capture ' + key);
    }
    if (image.preview) assert.equal(image.zoom.alt, image.preview.alt);
    if (key === 'mobile') assert.match(await find('#cw-origin').innerText(), /emulation|模拟/);
    report.images.push(image);
    assert(image.zoom.width <= width + 1, 'fit ' + key);
    await shot('zoom-' + key);
    if (key === 'real') {
      await act('.cw-zoom-size');
      assert.equal(await find('.cw-zoom-size').getAttribute('aria-pressed'), 'true');
      image.original = await inspectImage(key, dialog + ' img');
      assert(Math.abs(image.original.width * dpr - image.original.naturalWidth) <= 1, 'native pixels');
      // Pan past the file tree to the plugin toolbar in the captured workspace.
      await find('.cw-zoom-pan').evaluate(el => el.scrollTo(el.scrollWidth * 0.16, 0));
      const pan = await find('.cw-zoom-pan').boundingBox();
      await shot('toolbar', page, { clip: { x: pan.x, y: pan.y, width: Math.min(pan.width, 1100 / dpr), height: 275 / dpr } });
      await act('.cw-zoom-size');
    }
    await escape(opener, dialog);
  }

  async function galleries() {
    await choose('mode', 'real');
    const real = find('button[data-zoom="real"] img');
    await real.scrollIntoViewIfNeeded();
    await real.evaluate(img => img.decode());
    await shot('real', find('#demo'));
    if (evidence) {
      const { x, y, width, height } = await real.boundingBox();
      await shot('real-toolbar', page, { clip: { x, y, width: width * 0.55, height: height * 0.3 } });
    }
    await zoom('real');
    await choose('mode', 'play');
    const range = find('.compare input[type=range]');
    assert.equal(await range.inputValue(), '43');
    assert.equal(await find('.compare').evaluate(el => getComputedStyle(el).getPropertyValue('--pos')), '43%');
    if (width !== 1440) {
      if (touch) {
        await choose('split', 100);
        assert.equal(await range.inputValue(), '100');
        await choose('scene', 2);
        await zoom('box');
        await choose('detail', 5);
        await zoom('mobile');
      }
      return;
    }
    await range.press('ArrowRight');
    assert.equal(await range.inputValue(), '44');
    for (const [split, key] of [[100, 'explorer'], [0, 'cards']]) {
      await choose('split', split);
      assert.equal(await range.inputValue(), String(split));
      await shot(key, find('.compare'));
      await zoom(key);
    }
    for (const [group, keys] of [['scene', scenes], ['look', styles], ['detail', details]]) {
      assert.equal(await find(`button[data-${group}]`).count(), keys.length);
      for (const [i, key] of keys.entries()) {
        await choose(group, i);
        if (group === 'detail') {
          const href = await find('#cw-detail a').getAttribute('href');
          assert(href.startsWith(base + lang + '/guides/') && href.endsWith('/'), href);
        }
        const preview = group === 'look' ? '.looks' : `[data-gallery="${group}"]`;
        if (group !== 'look') {
          const img = find(preview + ' [data-zoom="' + key + '"] img');
          await img.scrollIntoViewIfNeeded();
          await img.evaluate(el => el.decode());
        }
        await shot(key, find(preview));
        await zoom(key);
      }
    }
    assert.equal(new Set(report.images.map(item => item.zoom.path)).size, 18);
  }

  async function demo() {
    const note = '.feed button[data-note="8"]';
    const slip = '.loose button[data-slip="8"]';
    const sample = 'Draft & "笔记" <i data-probe>literal</i> [[link]]';
    const synced = async count => {
      const first = await find('.inserts .inserted').allTextContents();
      assert.equal(first.length, count);
      assert.deepEqual(await find('.used .inserted').allTextContents(), first);
      assert.equal(await find('.undo').isDisabled(), !count);
      assert.equal(await find('.reverse').isDisabled(), !count);
      assert.equal(await find('[data-probe]').count(), 0);
    };

    await act('#try');
    await choose('layout', 1);
    await choose('layout', 0);
    await choose('tag', 1);
    const filtered = await find('.feed button[data-note]:visible').count();
    assert(filtered > 0 && filtered < 8);
    await choose('tag', 0);
    assert.equal(await find('.feed button[data-note]:visible').count(), 8);
    if (desktop) {
      await find('#new').press('Enter');
      await find('.quick textarea').waitFor();
      await escape('#new', '.demo-dialog[open]');
      await find('.feed button[data-note="2"]').dragTo(find('button[data-tag="4"]'));
      await choose('tag', 4);
      assert.equal(await find('.feed button[data-note="2"]').count(), 1);
      await choose('tag', 0);
    }
    await act('#new');
    const input = find('.quick textarea');
    await input.fill('  ');
    assert(await find('.quick button[type=submit]').isDisabled());
    await input.fill(sample);
    await act('.quick button[type=submit]');
    await find(note).waitFor();
    assert((await find(note).textContent()).includes(sample));
    assert((await find(slip).textContent()).includes(sample));
    await act(note);
    assert((await find('.reader').innerText()).includes(sample));
    await act('.keep');
    assert.equal(await find('.keep').getAttribute('aria-pressed'), 'true');
    if (touch) await act('.reader .back');
    await choose('tag', 4);
    await act(note);
    await act('.keep');
    assert.equal(await find('.keep').getAttribute('aria-pressed'), 'false');
    if (touch && await find('.reader .back').isVisible()) await act('.reader .back');
    await choose('tag', 3);
    await find(note).waitFor();

    if (desktop) await find(note).dragTo(find('.stage'));
    else await act('[data-put="8"]');
    await chooseInsert(0);
    await synced(1);
    assert.match(await find('.inserts [data-source="8"]').innerText(), /\[\[.+\]\]/);
    await act('.inserts [data-source="8"]');
    assert((await find('.demo-dialog[open]').innerText()).includes(sample));
    await escape('.inserts [data-source="8"]', '.demo-dialog[open]');
    await act('.drop');
    if (desktop) await find('[data-pick="8"]').press('Enter');
    else await act('[data-pick="8"]');
    await chooseInsert(1);
    await synced(2);
    assert((await find('.inserts .embed').textContent()).includes(sample));
    if (desktop) await find(slip).dragTo(find('.assembly .page'));
    else await act(slip);
    await chooseInsert(2);
    await synced(3);
    assert.equal((await find('.used .inserted').last().textContent()).trim(), sample);
    await act(slip);
    await chooseInsert(3);
    await synced(4);
    const last = find('.used .inserted').last();
    assert((await last.textContent()).includes(sample));
    assert.equal(await last.locator('h3').textContent(), await find(note + ' b').textContent());
    await shot('shared-draft', find('.assembly .page'));
    for (const [index, button] of ['.reverse', '.reverse', '.undo', '.undo'].entries()) {
      await act(button);
      await synced(3 - index);
    }
    for (const [key, index] of [['look', 1], ['shade', 5], ['density', 2], ['image', 1], ['image', 2]]) {
      await choose(key, index);
      for (const target of ['.feed', '.lookstack']) {
        assert.equal(await find(target).getAttribute('data-' + key), String(index), target + ' ' + key);
      }
    }
    await act('#returnTop');
    await find(note).waitFor();
    await act('.startnote');
    assert.equal(await input.inputValue(), '');
    await escape('.startnote', '.demo-dialog[open]');
    assert(await page.evaluate(() => ![localStorage, sessionStorage].some(store =>
      Object.values(store).some(value => value.includes('data-probe')))));
    await page.reload();
    await find('.feed button[data-note]').first().waitFor();
    assert.equal(await find(note).count(), 0);
    assert(!(await find('.cw-page').textContent()).includes(sample));

    async function chooseInsert(index) {
      await act(`button[data-insert="${index}"]`);
      await find('.demo-dialog[open]').waitFor({ state: 'hidden' });
    }
  }

  async function navigation() {
    const next = lang === 'en' ? 'zh' : 'en';
    await act('.cw-switch');
    await page.waitForURL(origin + base + next + '/');
    await find(`.cw-switch[href="${base}${lang}/"]`).waitFor();
    await act('#new');
    await find('.quick textarea').waitFor();
    await escape('#new', '.demo-dialog[open]');
    const slug = touch ? 'getting-started' : 'introduction';
    const href = base + next + '/guides/' + slug + '/';
    await act(`.cw-page a[href="${href}"]`);
    await page.waitForURL(origin + href);
    await find('cw-doc-actions').waitFor();
    await act('header .cw-brand');
    await page.waitForURL(origin + base + next + '/');
    await act('#new');
    await find('.quick textarea').waitFor();
    await escape('#new', '.demo-dialog[open]');
  }

  try {
    await page.goto(origin + base + lang + '/');
    await find('.cw-theme[aria-pressed]').waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.waitForLoadState('networkidle');
    if (width !== 1280) {
      const running = await page.evaluate(() => document.querySelector('.cw-page').getAnimations({ subtree: true })
        .filter(animation => animation.playState === 'running').map(animation => animation.animationName));
      assert.deepEqual(running, [], 'motion under prefers-reduced-motion');
    }
    report.initial = await resources(page);
    const originals = Object.values(JSON.parse(await find('#cw-zoom').getAttribute('data-originals')));
    assert.equal(originals.length, 18);
    for (const { path } of report.initial.media) {
      assert(!hidden.some(key => path.includes('/' + key + '.')), 'inactive screenshot ' + path);
      assert(!originals.some(item => path === item.src), 'eager zoom master ' + path);
    }
    assert.equal(await find('video').count(), 0);
    assert(await find('.cw-page a[href="https://community.obsidian.md/plugins/card-workspace"]').count() >= 2);
    await overview('light');
    await act('.cw-theme');
    await overview('dark');
    await act('.cw-theme');
    if (desktop || dpr > 1) await galleries();
    report.explored = await resources(page);
    if (desktop || dpr === 3 || width === 320) await demo();
    if (desktop || dpr === 3) await navigation();
    assert.deepEqual(report.errors, []);
    reports.push(report);
    console.log(prefix, 'initial media', report.initial.mediaCount, 'files,', report.initial.mediaBytes, 'bytes');
  } catch (error) {
    console.error(prefix, report.errors);
    throw error;
  } finally {
    await context.close();
  }
}

try {
  browser = await chromium.launch();
  await Promise.all(['zh', 'en'].map(async lang => {
    await checkSwitches(lang, false);
    await checkSwitches(lang, true);
    await check(lang, 1440, 960);
    await check(lang, 1280, 800);
    await check(lang, 768, 1024);
    await check(lang, 390, 844, 3);
    await check(lang, 320, 720);
    if (evidence) {
      await check(lang, 1440, 960, 2);
      await check(lang, 390, 844);
    }
  }));
  reports.sort((a, b) => a.lang.localeCompare(b.lang) || b.width - a.width || a.dpr - b.dpr);
  if (evidence) await writeFile(join(evidence, 'landing.json'), JSON.stringify(reports, null, 2) + '\n');
} finally {
  await browser?.close();
  await server.stop();
}
