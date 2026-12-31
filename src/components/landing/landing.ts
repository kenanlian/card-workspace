function initGallery(gallery: HTMLElement, signal: AbortSignal) {
  const buttons = gallery.querySelectorAll<HTMLButtonElement>('[data-show]');
  const panel = gallery.querySelector<HTMLElement>('div[data-panel]')!;
  const previews = new Map<string, DocumentFragment>();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let revision = 0;
  let clearFade: (() => void) | undefined;

  // Keep the actual responsive image in the page's document, even while
  // detached. The browser picks the candidate from the authored sizes/srcset.
  function prepare(key: string) {
    let content = previews.get(key);
    if (!content) {
      const slot = gallery.querySelector<HTMLTemplateElement>(`template[data-panel="${key}"]`)!;
      content = document.importNode(slot.content, true);
      previews.set(key, content);
    }
    const img = content.querySelector('img')!;
    img.loading = 'eager';
    return img;
  }

  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    for (const button of buttons) {
      const key = button.dataset.show!;
      if (key !== panel.dataset.panel) prepare(key);
    }
  }, { rootMargin: '400px 0px' });
  observer.observe(gallery);
  signal.addEventListener('abort', () => {
    observer.disconnect();
    clearFade?.();
  }, { once: true });

  function select(key: string) {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.show === key)));
  }

  buttons.forEach(button => button.addEventListener('click', async () => {
    const next = button.dataset.show!;
    const current = panel.dataset.panel!;
    const request = ++revision;
    select(next);
    panel.setAttribute('aria-busy', String(next !== current));
    if (next === current) return;

    clearFade?.();
    const img = prepare(next);
    // Retry a failed speculative load on demand.
    if (img.complete && !img.naturalWidth) img.srcset = img.srcset;
    try {
      await img.decode();
    } catch {
      if (signal.aborted || request !== revision) return;
      select(current);
      panel.setAttribute('aria-busy', 'false');
      return;
    }
    if (signal.aborted || request !== revision) return;

    const outgoing = document.createDocumentFragment();
    outgoing.append(...panel.childNodes);
    previews.set(current, outgoing);
    panel.replaceChildren(previews.get(next)!);
    panel.dataset.panel = next;
    panel.setAttribute('aria-busy', 'false');

    // Fade one inert layer over the fully opaque new preview. Restore the
    // outgoing button to its fragment synchronously before another switch.
    if (reduced.matches) return;
    const frame = outgoing.querySelector<HTMLElement>('.cw-preview')!;
    const old = frame.querySelector('button')!;
    old.inert = true;
    panel.querySelector('.cw-preview')!.append(old);
    const fade = old.animate({ opacity: [1, 0] }, { duration: 150, easing: 'ease-in-out', fill: 'forwards' });
    clearFade = () => {
      fade.onfinish = null;
      fade.cancel();
      frame.append(old);
      old.inert = false;
      clearFade = undefined;
    };
    fade.onfinish = clearFade;
  }, { signal }));
}

function initCompare(page: HTMLElement, signal: AbortSignal) {
  const compare = page.querySelector<HTMLElement>('.compare')!;
  const slider = compare.querySelector('input')!;
  const buttons = page.querySelectorAll<HTMLButtonElement>('[data-split]');
  function sync() {
    compare.style.setProperty('--pos', slider.value + '%');
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.split === slider.value)));
    slider.setAttribute('aria-valuetext', `${buttons[0].textContent} ${slider.value}%, ${buttons[1].textContent} ${100 - slider.valueAsNumber}%`);
  }
  slider.addEventListener('input', sync, { signal });
  buttons.forEach(button => button.addEventListener('click', () => {
    slider.value = button.dataset.split!;
    sync();
  }, { signal }));
  sync();
}

type Original = { src: string; width: number; height: number; alt: string };

function initZoom(page: HTMLElement, signal: AbortSignal) {
  const dialog = page.querySelector<HTMLDialogElement>('#cw-zoom')!;
  const originals: Record<string, Original> = JSON.parse(dialog.dataset.originals!);
  const origin = dialog.querySelector<HTMLElement>('#cw-origin')!;
  const size = dialog.querySelector<HTMLButtonElement>('.cw-zoom-size')!;
  const pan = dialog.querySelector<HTMLElement>('.cw-zoom-pan')!;
  let opener: HTMLElement | undefined;

  // One image pixel per physical screen pixel, including on Retina displays.
  function syncPixelSize() {
    const img = pan.querySelector('img');
    if (!img) return;
    img.style.width = Number(img.getAttribute('width')) / window.devicePixelRatio + 'px';
  }
  window.addEventListener('resize', syncPixelSize, { signal });

  function resize(actual: boolean) {
    size.setAttribute('aria-pressed', String(actual));
    size.textContent = actual ? size.dataset.fit! : size.dataset.actual!;
    pan.classList.toggle('cw-actual', actual);
    pan.scrollTo(0, 0);
  }

  page.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const trigger = event.target.closest<HTMLElement>('[data-zoom]');
    if (!trigger) return;
    opener = trigger;
    const id = trigger.dataset.zoom!;
    const { src, width, height, alt } = originals[id];
    const img = new Image(width, height);
    img.alt = alt;
    img.draggable = false;
    img.src = src;
    pan.replaceChildren(img);
    syncPixelSize();
    origin.textContent = id === 'mobile' ? origin.dataset.mobile! : origin.dataset.desktop!;
    resize(false);
    dialog.showModal();
  }, { signal });

  // Use native overflow for touch panning and keyboard scrolling at full size.
  size.addEventListener('click', () => resize(!pan.classList.contains('cw-actual')), { signal });
  pan.addEventListener('click', () => resize(!pan.classList.contains('cw-actual')), { signal });
  dialog.querySelector('.cw-zoom-close')!.addEventListener('click', () => dialog.close(), { signal });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }, { signal });
  dialog.addEventListener('close', () => {
    pan.replaceChildren();
    opener?.focus({ preventScroll: true });
  }, { signal });
  signal.addEventListener('abort', () => dialog.close(), { once: true });
}

export function initLanding(page: HTMLElement) {
  const controller = new AbortController();
  const { signal } = controller;
  document.addEventListener('astro:before-swap', () => controller.abort(), { once: true });
  page.querySelectorAll<HTMLElement>('[data-gallery]').forEach(gallery => initGallery(gallery, signal));
  initCompare(page, signal);
  initZoom(page, signal);
  page.querySelector('.cw-skip')!.addEventListener('click', () => {
    page.querySelector<HTMLElement>('#cw-main')!.focus({ preventScroll: true });
  }, { signal });
  const header = page.querySelector('.cw-header')!;
  const updateHeader = () => header.classList.toggle('cw-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', updateHeader, { passive: true, signal });
  updateHeader();
}
