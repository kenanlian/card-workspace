import reading from './reading.json';
import { VERSION, type Locale } from './site';

export const styles = ['default', 'outline', 'list', 'flat', 'accent-bar'];
export const shades = [
  '#f6f6f6', '#dbe9f5', '#e3f2e6', '#f7edcd', '#fae3df',
  '#eee3f9', '#dcf3f2', '#ffebd9', '#fae0f0',
];

const copy = {
  en: {
    live: 'Live demo', real: 'In Obsidian', read: 'Reading', draftTab: 'Draft',
    vault: 'Reading Notes', writing: 'Writing', tags: 'Tags', box: 'Card box',
    layouts: ['Card view', 'Compact list'], back: 'Back', undo: 'Undo',
    drop: 'Drop a card here or click to choose', pick: 'Choose a card',
    cafe: 'Two baristas beneath the menus at a café counter', library: 'Sunlit library shelves',
    hint: 'Simplified demo · Open a card to read. Drag left to save it to Sources or right to add it to the draft.',
    mobileHint: 'Simplified demo · Read a card or tap + to insert.',
    actual: `Obsidian default light theme · Card Workspace ${VERSION} · Sample vault`,
    close: 'Close', how: 'Add to draft as…',
    options: [
      ['Link', 'Link to the source note'],
      ['Embed', 'Display the source inside the draft'],
      ['Body', 'Copy the text without altering the source'],
      ['Title + Body', 'Copy the note title and text'],
    ],
    placeholder: 'What’s on your mind?', input: 'New note',
    privacy: 'Saved to Ideas on this page only. Nothing is uploaded. Reloading clears your notes.', submit: 'Add to stream',
    reuse: 'Write it down. Use it again.',
    reuseCopy: ['Drag a thought into the draft or pick a card.', 'Keep a link or bring in the whole passage?'],
    capture: 'Capture a thought', shared: 'Interactive demo · Shares the draft above',
    looks: 'Cards, your way.',
    lookCopy: ['Keep photos small or give them the full width.', 'See what feels right for you.'],
    controls: ['Card style', 'Image placement', 'Background color', 'Spacing'],
    look: ['Default', 'Outline', 'List', 'Flat', 'Accent'],
    image: ['Thumbnail', 'Inline', 'Text only'],
    shade: ['Default', 'Blue', 'Green', 'Yellow', 'Red', 'Purple', 'Cyan', 'Orange', 'Pink'],
    density: ['Compact', 'Standard', 'Roomy'],
    returnTop: 'See it in the demo', lookReal: 'Style screenshot',
    ui: {
      filters: ['All notes', 'Reading', 'Observations', 'Ideas', 'Sources'],
      save: 'Add to Sources', remove: 'Remove from Sources', insert: 'Insert into draft',
      saved: 'Added to Sources. Original file unchanged.', existing: 'Already in Sources',
      removed: 'Removed from Sources. Original file unchanged.',
      empty: 'Open a note and bookmark it to add it to Sources.',
      quick: 'Quick note', now: 'Just now', captured: 'Saved to Ideas. Try adding it to your draft.',
      inserted: 'Added to draft · Original unchanged', undone: 'Last insert undone',
      tryIt: 'Drag a card into the draft on the right', tap: 'Tap + on a card to insert it.',
      release: 'Drop here to insert into the draft',
    },
  },
  zh: {
    live: '交互演示', real: '实际界面', read: '阅读', draftTab: '写作草稿',
    vault: '阅读与日常', writing: '写作', tags: '标签', box: '卡片盒',
    layouts: ['卡片视图', '紧凑列表'], back: '返回卡片', undo: '撤销插入',
    drop: '拖一张卡片到这里，或点击选择', pick: '选择一张卡片',
    cafe: '咖啡馆吧台上的菜单和两位咖啡师', library: '阳光照在图书馆的书架上',
    hint: '简化演示 · 点卡片阅读，向左拖进「写作素材」，向右拖进草稿。',
    mobileHint: '简化演示 · 点卡片阅读，点 ＋ 插入草稿。',
    actual: `Obsidian 默认浅色主题 · Card Workspace ${VERSION} · 示例库实拍`,
    close: '关闭', how: '怎么放进草稿？',
    options: [
      ['链接', '插入指向原笔记的双链'],
      ['嵌入', '在草稿里展示原笔记'],
      ['正文', '复制文字，保留原笔记不变'],
      ['标题 + 正文', '同时带上笔记标题'],
    ],
    placeholder: '记下此刻的想法…', input: '新笔记内容',
    privacy: '存入「灵感」 · 仅在本页保留，不上传，刷新后清空', submit: '加入卡片流',
    reuse: '写下，然后重新使用。',
    reuseCopy: ['把刚才的想法拖进草稿，或点一张卡片。', '留一个链接，还是带走整段文字？'],
    capture: '随手记一张', shared: '交互示意 · 与顶部共用同一份草稿',
    looks: '卡片，随你喜欢。',
    lookCopy: ['把照片收成缩略图，或在标题下方铺开。', '试试哪种样子读起来最舒服。'],
    controls: ['卡片风格', '图片位置', '背景颜色', '间距'],
    look: ['默认', '极简', '列表', '扁平', '强调条'],
    image: ['右侧缩略图', '标题下方', '纯文字'],
    shade: ['默认', '蓝色', '绿色', '黄色', '红色', '紫色', '青色', '橙色', '粉色'],
    density: ['紧凑', '默认间距', '宽松'],
    returnTop: '在顶部演示中查看', lookReal: '对照风格实拍',
    ui: {
      filters: ['全部笔记', '阅读', '观察', '灵感', '写作素材'],
      save: '加入写作素材', remove: '移出写作素材', insert: '插入草稿',
      saved: '已收入「写作素材」，原笔记仍在', existing: '已在「写作素材」中',
      removed: '已移出写作素材，原笔记仍在', empty: '打开笔记，点书签加入写作素材',
      quick: '随手记', now: '刚刚', captured: '已加入「灵感」，可以插入草稿了',
      inserted: '已插入草稿 · 原笔记不变', undone: '已撤销上一次插入',
      tryIt: '把一张卡片拖到右侧草稿里', tap: '点卡片右下角的 ＋ 插入草稿',
      release: '松手，插入写作草稿',
    },
  },
};

export function demo(locale: Locale) {
  const { cards, ...draft } = reading[locale];
  const notes = cards.map(([title, body, extra, tag, pic, date], id) => ({
    id, title, body, extra, tag, pic, date,
  }));
  return { ...copy[locale], ...draft, notes };
}

export type Demo = ReturnType<typeof demo>;
export type Note = Demo['notes'][number];
