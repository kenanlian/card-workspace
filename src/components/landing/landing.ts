function initGallery(gallery: HTMLElement, signal: AbortSignal) {
  const buttons = gallery.querySelectorAll<HTMLButtonElement>('[data-show]');
  const panel = gallery.querySelector<HTMLElement>('div[data-panel]')!;
  buttons.forEach(button => button.addEventListener('click', () => {
    const next = button.dataset.show!;
    if (panel.dataset.panel === next) return;
    // Store the outgoing panel in the vacated template, keeping just one active.
    const slot = gallery.querySelector<HTMLTemplateElement>(`template[data-panel="${next}"]`)!;
    const outgoing = document.createDocumentFragment();
    outgoing.append(...panel.childNodes);
    panel.replaceChildren(slot.content);
    slot.content.append(outgoing);
    slot.dataset.panel = panel.dataset.panel!;
    panel.dataset.panel = next;
    buttons.forEach(other => other.setAttribute('aria-pressed', String(button === other)));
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
