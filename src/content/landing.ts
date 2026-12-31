import {
  COMMUNITY_PLUGIN, RELEASES, CURRENT_RELEASE, REPO, VERSION,
  docsHref, homeHref, repoLabel, versionTitle, type Locale,
} from './site';

export type { Locale };

export function getLanding(locale: Locale) {
  const t = (en: string, zh: string) => locale === 'zh' ? zh : en;
  const guide = (slug: string) => docsHref(locale, 'guides/' + slug);
  const actual = t('Obsidian screenshot', 'Obsidian 实际界面');
  const emulated = t('Obsidian mobile emulation on desktop', 'Obsidian 桌面端模拟的移动界面');

  return {
    version: VERSION,
    versionTitle: versionTitle[locale],
    versionHref: CURRENT_RELEASE,
    themeLabel: t('Switch color theme', '切换颜色主题'),
    languageMenuLabel: t('Choose language', '选择语言'),
    languageHref: homeHref(locale === 'zh' ? 'en' : 'zh'),
    docsLabel: t('Docs', '文档'),
    docsHref: guide('introduction'),
    repoLabel: repoLabel[locale],
    repoHref: REPO,
    installHref: COMMUNITY_PLUGIN,
    install: t('Install', '安装插件'),
    installFull: t('Install in Obsidian', '在 Obsidian 中安装'),
    skip: t('Skip to content', '跳到主要内容'),
    hero: {
      kicker: t('Obsidian plugin', 'Obsidian 插件'),
      verbs: t('Capture, gather, organize, reframe', '输入，汇集，整理，重构'),
      dash: t('—', '——'),
      end: t('understand', '理解'),
      lede: t('Turn your Obsidian notes into cards and bring them into your writing.', '把散落在 Obsidian 里的笔记汇成卡片，带回正在写的文章。'),
      try: t('Try it', '动手试试'),
    },
    compare: {
      title: t('More than filenames.', '笔记，不只是文件名。'),
      first: t('A bookshelf. A thought in the margin.', '一排书架，一句读书时的随想。'),
      second: t('Sometimes a glimpse is all it takes.', '有时候，认出一篇笔记只需要一眼。'),
      explorer: t('Files', '文件列表'),
      cards: t('Cards', '卡片流'),
      label: t('Compare files and cards', '对比文件列表和卡片流'),
      hint: t('Drag to compare the same notes', '左右拖动，对比同一组笔记'),
    },
    scenesTitle: t('Bring scattered notes together.', '让散落的笔记，在这里相遇。'),
    scenes: [
      {
        id: 'filter', label: t('Filter', '筛选'),
        copy: t('Select Observations to read notes from the library, café and teahouse together.', '选中「观察」，把图书馆、咖啡馆和茶馆的随笔放在一起读。'),
      },
      {
        id: 'links', label: t('Backlinks', '双链'),
        copy: t('Read the sentences that link back to this essay without opening every note.', '沿着反链，看到每篇笔记是在哪一句话里提到这篇文章的。'),
      },
      {
        id: 'box', label: t('Card box', '卡片盒'),
        copy: t('Collect sources in a box. Even if you take a note out, the original file stays where it was.', '把写作素材收进一个盒子。即使从盒子里移除，原笔记仍在原处。'),
      },
      {
        id: 'multi', label: t('Multi-stream', '多卡片流'),
        copy: t('On desktop, keep sources and backlinks open side by side as you write.', '桌面端可以把素材和反链并排展开，在编辑器旁对照阅读。'),
      },
    ],
    detailsTitle: t('Small touches for everyday use.', '日常用得上的小细节。'),
    details: [
      {
        id: 'capture', icon: 'pen', label: t('Quick input & templates', '快速输入与模板'),
        copy: t('Set a global shortcut on desktop to capture ideas from other apps. Use a template for familiar formats.', '设置桌面全局快捷键后，在其他应用里也能随手记。常用格式可以交给模板。'),
        href: guide('quick-input-and-templates'),
      },
      {
        id: 'search', icon: 'list', label: t('Local search', '本地全文搜索'),
        copy: t('Try “read” to find matching passages. Jump from an excerpt to the original note.', '用「读」搜索正文，从命中的片段跳回原文。'),
        href: guide('browsing-cards'),
      },
      {
        id: 'tasks', icon: 'task', label: t('Tasks', '任务视图'),
        copy: t('See tasks from several notes together. Check one off and the original note updates too.', '把几篇笔记中的待办汇集到一起。勾选任务，原笔记也随之更新。'),
        href: guide('task-view'),
      },
      {
        id: 'bulk', icon: 'stack', label: t('Bulk actions', '批量整理'),
        copy: t('Choose a set of cards to tag, update their properties, or add them to a box together.', '选中一组卡片，统一添加标签、修改属性，或一起收入卡片盒。'),
        href: guide('writing-and-organizing'),
      },
      {
        id: 'inline', icon: 'mount', label: t('File previews', '文件与图片预览'),
        copy: t('Show photos below their titles. Browse images, PDFs, Canvas boards and Excalidraw files as cards.', '把照片放在标题下方，也能浏览图片文件、PDF、Canvas 和 Excalidraw 卡片。'),
        href: guide('browsing-cards'),
      },
      {
        id: 'mobile', icon: 'card', label: t('Mobile & tablet', '手机与平板'),
        copy: t('Browse a single stream and use the card menu to insert material into the note you are editing.', '在单列卡片流里浏览，打开卡片菜单，把内容插入正在编辑的笔记。'),
        href: guide('mobile'),
      },
    ],
    guideLabel: t('Read guide', '查看文档'),
    actual,
    emulated,
    zoom: {
      enlarge: t('Enlarge', '放大'),
      actualSize: t('Actual pixels', '原始像素'),
      fit: t('Fit to screen', '适应屏幕'),
      close: t('Close', '关闭'),
      origin: t('Obsidian default light theme', 'Obsidian 默认浅色主题') + ' · Card Workspace ' + VERSION,
    },
    alt: {
      real: t('Card Workspace beside the draft in Obsidian', 'Obsidian 编辑器旁的 Card Workspace 卡片流'),
      explorer: t('Reading notes by filename in File Explorer', '文件列表中的阅读笔记文件名'),
      cards: t('The same notes with excerpts and photo thumbnails', '含摘要和照片缩略图的同一组笔记卡片'),
      filter: t('Notes filtered by the Observations tag', '按「观察」标签筛选的笔记'),
      links: t('Backlinks to the draft with excerpts', '草稿的反向链接与上下文片段'),
      box: t('Source notes collected in a card box', '卡片盒里收集的写作素材'),
      multi: t('Two card streams showing sources and backlinks beside the draft on desktop', '桌面端草稿旁并排显示写作素材与反链的两个卡片流'),
      'style-default': t('Default card style', '默认卡片样式'),
      'style-outline': t('Outline card style', '极简卡片样式'),
      'style-list': t('List card style', '列表卡片样式'),
      'style-flat': t('Flat card style', '扁平卡片样式'),
      'style-accent-bar': t('Cards with an accent bar', '带强调条的卡片'),
      capture: t('A note in the desktop quick input window', '桌面快速输入窗口中的笔记'),
      search: t('Local full-text search with matching passages', '本地全文搜索命中的正文片段'),
      tasks: t('Tasks from several notes in Task view', '任务视图中来自多篇笔记的待办'),
      bulk: t('Multiple cards selected for bulk actions', '选中多张卡片进行批量操作'),
      inline: t('Cards with photos below the titles', '在标题下方预览照片的卡片'),
      mobile: t('Single card stream in mobile emulation on desktop', '桌面端模拟移动界面中的单列卡片流'),
    },
    finish: {
      title: t('Your notes stay yours.', '笔记，始终属于你。'),
      body: t('Keep your existing Obsidian vault. No migration. Your notes remain local Markdown files.', '继续使用原来的 Obsidian 仓库。无需迁移，笔记仍是本地 Markdown 文件。'),
      quick: t('Quick start', '快速开始'),
      href: guide('getting-started'),
      caption: t('Open source · Obsidian 1.11.4+ · Desktop, Android and iOS / iPadOS', '开源 · Obsidian 1.11.4+ · 桌面端、Android 与 iOS / iPadOS'),
    },
    footer: [
      { label: t('Installation', '安装说明'), href: guide('installation') },
      { label: t('Releases', '版本记录'), href: RELEASES },
      { label: t('Feedback ↗', '问题反馈 ↗'), href: REPO + '/issues' },
    ],
  } as const;
}

export type ShotId = keyof ReturnType<typeof getLanding>['alt'];
