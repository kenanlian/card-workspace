import type { Demo, Note } from '../../content/demo';

function mount(root: HTMLElement) {
  const get = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const all = (selector: string) => [...root.querySelectorAll<HTMLButtonElement>(selector)];
  const clone = (id: string) =>
    get<HTMLTemplateElement>(id).content.firstElementChild!.cloneNode(true) as HTMLButtonElement;
  const controller = new AbortController();
  const { signal } = controller;
  const small = matchMedia('(max-width: 680px)');
  const desk = get('#demo');
  const { notes, sources, ui }: Pick<Demo, 'notes' | 'sources' | 'ui'> = JSON.parse(desk.dataset.state!);
  const sampleCount = notes.length;
  const box = new Set(sources);
  const feed = get('.feed');
  const reader = get('.reader');
  const writer = get('.writer');
  const modal = get<HTMLDialogElement>('.demo-dialog');
  const input = get<HTMLTextAreaElement>('.quick textarea');
  const submit = get<HTMLButtonElement>('.quick button');
  const related = [2, 6, 0, 4, 3, 7, 1, 5];
  const cards = [...feed.querySelectorAll<HTMLElement>('.noteWrap')];
  const library = cards[0].querySelector('img')!;
  const slipTemplate = get('.slip').cloneNode(true) as HTMLButtonElement;
  const drafts = [get('.inserts'), get('.used')];
  let filter = 0;
  let selected = 0;
  let writing = true;
  let pending = 0;
  let below = false;
  let timer = 0;
  let dragging: number | null = null;

  function notify(text: string) {
    const toast = get('.demo-toast');
    clearTimeout(timer);
    toast.textContent = text;
    toast.classList.add('show');
    timer = window.setTimeout(() => toast.classList.remove('show'), 2300);
  }

  function press(group: string, value: string | number) {
    for (const button of all('button[data-' + group + ']')) {
      button.setAttribute('aria-pressed', String(button.dataset[group] === String(value)));
    }
  }

  function visible(topic: number) {
    // New captures appear first. Sample notes retain the order of the vault.
    return [...notes.slice(sampleCount).reverse(), ...notes.slice(0, sampleCount)]
      .filter(note => !topic || (topic === 4 ? box.has(note.id) : note.tag === ui.filters[topic]));
  }

  function updateCounts() {
    for (const button of all('[data-tag]')) {
      const count = visible(Number(button.dataset.tag)).length;
      button.querySelector('span')!.textContent = String(count);
    }
  }

  function displayFeed(topic: number, id?: number) {
    if (topic === 4 && !box.size) {
      notify(ui.empty);
      return;
    }
    filter = topic;
    const subset = visible(topic);
    selected = id ?? subset[0].id;
    press('tag', topic);
    get('#feedTitle').textContent = ui.filters[topic];
    feed.replaceChildren(...subset.map(note => cards[note.id]));
    feed.scrollTop = 0;
    if (!writing) renderReader();
    show(writing, false);
  }

  function show(draft: boolean, open = true) {
    writing = draft;
    reader.hidden = draft;
    writer.hidden = !draft;
    get('.panes').classList.toggle('reading', open);
    press('view', open || !small.matches ? (draft ? 'draft' : 'read') : '');
    press('note', draft || (!open && small.matches) ? '' : selected);
  }

  function updateBookmark() {
    const button = get('.keep');
    const saved = box.has(selected);
    button.title = saved ? ui.remove : ui.save;
    button.setAttribute('aria-label', button.title);
    button.setAttribute('aria-pressed', String(saved));
  }

  // The same three cards are available as click targets and draggable sources.
  function syncSlips() {
    const recent = notes.slice(sampleCount).reverse().map(n => n.id);
    const others = notes.filter(n => !sources.includes(n.id)).map(n => n.id);
    const ids = [...new Set([...recent, ...[...box].reverse(), ...others])].slice(0, 3).reverse();
    get('.loose').replaceChildren(...ids.map(id => {
      const slip = slipTemplate.cloneNode(true) as HTMLButtonElement;
      const note = notes[id];
      slip.dataset.slip = String(id);
      if (!note.pic) slip.querySelector('img')?.remove();
      slip.querySelector('b')!.textContent = note.title;
      slip.querySelector('.excerpt')!.textContent = note.body;
      slip.querySelector('.tag')!.textContent = '#' + note.tag;
      return slip;
    }));
  }

  function bookmark(id: number, remove = false) {
    if (remove) {
      box.delete(id);
      if (filter === 4) displayFeed(0, id);
      notify(ui.removed);
    } else if (box.has(id)) {
      notify(ui.existing);
      return;
    } else {
      box.add(id);
      if (filter === 4) displayFeed(4, selected);
      notify(ui.saved);
    }
    updateCounts();
    updateBookmark();
    syncSlips();
  }

  // All user text goes through textContent. No Markdown parsing or storage.
  function contents(parent: Element, note: Note, photo: boolean) {
    parent.replaceChildren();
    if (photo && note.pic) {
      const image = library.cloneNode() as HTMLImageElement;
      image.alt = desk.dataset.library!;
      parent.append(image);
    }
    for (const text of [note.body, note.extra]) {
      if (!text) continue;
      const p = document.createElement('p');
      p.textContent = text;
      parent.append(p);
    }
  }

  function renderReader() {
    const note = notes[selected];
    get('.reader h2').textContent = note.title;
    get('.topic').textContent = note.tag;
    get('.byline').textContent = note.date + '　#' + note.tag;
    contents(get('.reader .contents'), note, true);
    const next = notes[related[selected]];
    get('.related').hidden = !next;
    get('.related span').textContent = next?.title ?? '';
    updateBookmark();
    reader.scrollTop = 0;
  }

  function openReader(id: number) {
    selected = id;
    renderReader();
    show(false);
    reader.scrollTop = 0;
    get('.reader h2').focus({ preventScroll: true });
  }

  function dialog(name: 'choose' | 'pick' | 'quick' | 'source') {
    for (const panel of modal.querySelectorAll<HTMLElement>(':scope > div, :scope > form')) {
      panel.hidden = !panel.classList.contains(name);
    }
    modal.setAttribute('aria-labelledby', name + '-title');
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    if (name === 'quick') input.focus();
    else if (name === 'source') get('#source-title').focus();
    else get('.' + name + ' button').focus();
  }

  function pick(fromWriting: boolean) {
    below = fromWriting;
    get('.pick p').textContent = ui.filters[below ? 0 : filter];
    get('.pocket').replaceChildren(...visible(below ? 0 : filter).map(note => {
      const option = clone('#pick-card');
      option.dataset.pick = String(note.id);
      option.querySelector('span')!.textContent = note.title;
      return option;
    }));
    dialog('pick');
  }

  function choose(id: number, fromWriting = false) {
    below = fromWriting;
    pending = id;
    get('.choose p').textContent = notes[id].title;
    dialog('choose');
  }

  function preview(id: number) {
    get('#source-title').textContent = notes[id].title;
    contents(get('.source .contents'), notes[id], true);
    dialog('source');
  }

  function undoState() {
    for (const button of all('.undo, .reverse')) button.disabled = !drafts[0].childElementCount;
  }

  function insert(mode: number) {
    modal.close();
    const note = notes[pending];
    const block = document.createElement('div');
    block.className = 'inserted';
    if (mode < 2) {
      const link = clone('#source-link');
      link.dataset.source = String(note.id);
      link.querySelector('span')!.textContent = mode === 0 ? '[[' + note.title + ']]' : note.title;
      if (mode === 1) {
        const embed = document.createElement('div');
        embed.className = 'embed';
        contents(embed, note, false);
        embed.prepend(link);
        block.append(embed);
      } else block.append(link);
    } else {
      contents(block, note, false);
      if (mode === 3) {
        const heading = document.createElement('h3');
        heading.textContent = note.title;
        block.prepend(heading);
      }
    }

    // Mirror each insertion in both views. Undo removes the same last pair.
    drafts[0].append(block);
    drafts[1].append(block.cloneNode(true));
    undoState();
    if (!below) show(true);
    const scroller = below ? drafts[1] : writer;
    const last = drafts[below ? 1 : 0].lastElementChild!;
    scroller.scrollTop += last.getBoundingClientRect().bottom - scroller.getBoundingClientRect().bottom + 16;
    get(below ? '.reverse' : '.undo').focus({ preventScroll: true });
    notify(ui.inserted);
  }

  function undo(fromWriting: boolean) {
    for (const draft of drafts) draft.lastElementChild?.remove();
    undoState();
    if (!drafts[0].childElementCount) get(fromWriting ? '.drop2' : '.drop').focus();
    notify(ui.undone);
  }

  function capture(event: Event) {
    event.preventDefault();
    const body = input.value.trim();
    if (!body) return;
    const id = notes.length;
    const title = ui.quick + ' · ' + (id - sampleCount + 1);
    notes.push({ id, title, body, extra: '', tag: ui.filters[3], pic: '', date: ui.now });
    const wrap = cards[1].cloneNode(true) as HTMLElement;
    wrap.querySelector<HTMLElement>('.note')!.dataset.note = String(id);
    wrap.querySelector('b')!.textContent = title;
    wrap.querySelector('.excerpt')!.textContent = body;
    wrap.querySelector('time')!.textContent = ui.now;
    wrap.querySelector('.meta span')!.textContent = '#' + ui.filters[3];
    const put = wrap.querySelector<HTMLElement>('.put')!;
    put.dataset.put = String(id);
    put.setAttribute('aria-label', ui.insert + ' · ' + title);
    cards.push(wrap);
    input.value = '';
    modal.close();
    writing = true;
    displayFeed(3, id);
    updateCounts();
    syncSlips();
    get(below ? '[data-slip="' + id + '"]' : '[data-note="' + id + '"]').focus({ preventScroll: true });
    notify(ui.captured);
  }

  function mode(real: boolean) {
    press('mode', real ? 'real' : 'play');
    get('.window').hidden = get('.liveTip').hidden = real;
    get('.photoReal').hidden = get('.actualTip').hidden = !real;
  }

  function layout(compact: boolean) {
    feed.classList.toggle('compact', compact);
    press('layout', Number(compact));
  }

  function jump(toLooks: boolean) {
    mode(false);
    if (toLooks) {
      layout(false);
      displayFeed(0);
    }
    show(true, false);
    feed.scrollTop = 0;
    get('[data-mode="play"]').focus({ preventScroll: true });
    desk.scrollIntoView({ block: 'center' });
    if (!toLooks) notify(small.matches ? ui.tap : ui.tryIt);
  }

  function appearance(button: HTMLButtonElement) {
    for (const key of ['look', 'image', 'shade', 'density']) {
      const value = button.dataset[key];
      if (value === undefined) continue;
      press(key, value);
      for (const stack of [feed, get('.lookstack')]) {
        stack.dataset[key] = value;
        if (key === 'shade') {
          if (value === '0') stack.style.removeProperty('--wash');
          else stack.style.setProperty('--wash', button.style.backgroundColor);
        }
      }
      if (key === 'look') get('#lookReal').dataset.zoom = button.dataset.shot;
    }
  }

  root.addEventListener('click', event => {
    const button = (event.target as Element).closest<HTMLButtonElement>('button, #try');
    if (!button) return;
    const data = button.dataset;
    if (button.id === 'try' || button.id === 'returnTop') {
      event.preventDefault();
      jump(button.id === 'returnTop');
    } else if (button.matches('#new, .startnote')) {
      below = button.matches('.startnote');
      input.value = '';
      submit.disabled = true;
      dialog('quick');
    } else if (button.matches('.demo-dialog .close')) modal.close();
    else if (data.mode) mode(data.mode === 'real');
    else if (data.layout) layout(data.layout === '1');
    else if (data.tag) displayFeed(Number(data.tag));
    else if (data.note) openReader(Number(data.note));
    else if (data.view === 'read') openReader(selected);
    else if (data.view === 'draft') {
      show(true);
      get('.writer h2').focus({ preventScroll: true });
    } else if (button.matches('.back')) {
      show(writing, false);
      get('[data-note="' + selected + '"]').focus();
    } else if (button.matches('.keep')) bookmark(selected, box.has(selected));
    else if (button.matches('.related')) {
      const next = related[selected];
      if (!visible(filter).includes(notes[next])) displayFeed(0, next);
      openReader(next);
      if (!small.matches) get('[data-note="' + next + '"]').scrollIntoView({ block: 'nearest' });
    } else if (button.matches('.push')) choose(selected);
    else if (button.matches('.drop, .drop2')) pick(button.matches('.drop2'));
    else if (button.matches('.undo, .reverse')) undo(button.matches('.reverse'));
    else if (data.put) choose(Number(data.put));
    else if (data.slip) choose(Number(data.slip), true);
    else if (data.pick) choose(Number(data.pick), below);
    else if (data.insert) insert(Number(data.insert));
    else if (data.source) preview(Number(data.source));
    else if (button.closest('.looks .group')) appearance(button);
  }, { signal });

  input.addEventListener('input', () => { submit.disabled = !input.value.trim(); }, { signal });
  get('.quick').addEventListener('submit', capture, { signal });
  modal.addEventListener('click', event => {
    if (event.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
  }, { signal });

  function endDrag() {
    dragging = null;
    root.querySelectorAll('.held, .aim').forEach(el => el.classList.remove('held', 'aim'));
  }
  root.addEventListener('dragstart', event => {
    const card = (event.target as Element).closest<HTMLElement>('[data-note], [data-slip]');
    if (!card || !event.dataTransfer) return;
    dragging = Number(card.dataset.note ?? card.dataset.slip);
    event.dataTransfer.effectAllowed = 'copy';
    event.dataTransfer.setData('text/plain', notes[dragging].title);
    card.classList.add('held');
  }, { signal });
  root.addEventListener('dragend', endDrag, { signal });
  for (const target of [get('.stage'), get('.assembly .page'), get('[data-tag="4"]')]) {
    target.addEventListener('dragover', event => {
      if (dragging === null) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
      target.classList.add('aim');
    }, { signal });
    target.addEventListener('dragleave', event => {
      if (!target.contains(event.relatedTarget as Node | null)) target.classList.remove('aim');
    }, { signal });
    target.addEventListener('drop', event => {
      if (dragging === null) return;
      event.preventDefault();
      const id = dragging;
      endDrag();
      if (target.dataset.tag) bookmark(id);
      else choose(id, target.matches('.page'));
    }, { signal });
  }

  show(true, false);
  small.addEventListener('change', () => show(writing, false), { signal });
  // A browser restoring this page from its history cache reuses the DOM.
  // Discard temporary text before the browser freezes that snapshot.
  window.addEventListener('pagehide', event => {
    if (!event.persisted) return;
    modal.close();
    input.value = '';
    notes.length = cards.length = sampleCount;
    box.clear();
    sources.forEach(id => box.add(id));
    drafts.forEach(draft => draft.replaceChildren());
    get('.source .contents').replaceChildren();
    get('.reader .contents').replaceChildren();
    undoState();
    writing = true;
    displayFeed(0);
    updateCounts();
    syncSlips();
  }, { signal });
  return () => {
    clearTimeout(timer);
    modal.close();
    controller.abort();
  };
}

let dispose: (() => void) | undefined;
function start() {
  const root = document.querySelector<HTMLElement>('.cw-page:has(#demo)');
  if (root && !dispose) dispose = mount(root);
}
start();
document.addEventListener('astro:page-load', start);
document.addEventListener('astro:before-swap', () => {
  dispose?.();
  dispose = undefined;
});
