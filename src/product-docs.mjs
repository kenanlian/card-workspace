// Current manual in reading order, shared by Starlight and the text exports.
export const productDocs = [
  {
    label: 'Getting started',
    translations: { 'zh-CN': '快速入门' },
    items: [
      {
        label: 'Introduction',
        translations: { 'zh-CN': '简介' },
        slug: 'guides/introduction',
        fragment: 'model',
      },
      {
        label: 'Installation',
        translations: { 'zh-CN': '安装' },
        slug: 'guides/installation',
        fragment: 'install',
      },
      {
        label: 'Getting started',
        translations: { 'zh-CN': '快速开始' },
        slug: 'guides/getting-started',
        fragment: 'start',
      },
    ],
  },
  {
    label: 'Workflows',
    translations: { 'zh-CN': '使用场景' },
    items: [
      {
        label: 'Capture ideas for later',
        translations: { 'zh-CN': '随手记录灵感' },
        slug: 'workflows/capture-ideas',
        fragment: 'ideas',
      },
      {
        label: 'Organize without moving files',
        translations: { 'zh-CN': '不移动文件整理笔记' },
        slug: 'workflows/organize-without-moving',
        fragment: 'organize',
      },
      {
        label: 'Review related notes daily',
        translations: { 'zh-CN': '每天回顾关联资料' },
        slug: 'workflows/review-related-notes',
        fragment: 'review',
      },
      {
        label: 'Turn sources into a draft',
        translations: { 'zh-CN': '把素材写成文章' },
        slug: 'workflows/write-from-sources',
        fragment: 'draft',
      },
      {
        label: 'Manage scattered tasks',
        translations: { 'zh-CN': '集中处理分散的待办' },
        slug: 'workflows/manage-tasks',
        fragment: 'todo',
      },
      {
        label: 'Build a live follow-up list',
        translations: { 'zh-CN': '搭建动态跟进工作区' },
        slug: 'workflows/dynamic-workspace',
        fragment: 'followup',
      },
    ],
  },
  {
    label: 'Feature guides',
    translations: { 'zh-CN': '功能指南' },
    items: [
      {
        label: 'Quick input and templates',
        translations: { 'zh-CN': '快速输入与模板' },
        slug: 'guides/quick-input-and-templates',
        fragment: 'capture',
      },
      {
        label: 'Navigation',
        translations: { 'zh-CN': '导航' },
        slug: 'guides/navigation',
        fragment: 'navigate',
      },
      {
        label: 'Multiple card streams',
        translations: { 'zh-CN': '多卡片流' },
        slug: 'guides/multi-card-stream',
        fragment: 'streams',
      },
      {
        label: 'Query view',
        translations: { 'zh-CN': '查询视图' },
        slug: 'guides/query-view',
        fragment: 'query',
      },
      {
        label: 'Property filters',
        translations: { 'zh-CN': '属性筛选' },
        slug: 'guides/property-filters',
        fragment: 'properties',
      },
      {
        label: 'Linked notes',
        translations: { 'zh-CN': '双链导航' },
        slug: 'guides/linked-notes',
        fragment: 'links',
      },
      {
        label: 'Card boxes',
        translations: { 'zh-CN': '卡片盒' },
        slug: 'guides/card-boxes',
        fragment: 'boxes',
      },
      {
        label: 'Browsing cards',
        translations: { 'zh-CN': '浏览卡片' },
        slug: 'guides/browsing-cards',
        fragment: 'browse',
      },
      {
        label: 'Task view',
        translations: { 'zh-CN': '任务视图' },
        slug: 'guides/task-view',
        fragment: 'tasks',
      },
      {
        label: 'Writing and organizing',
        translations: { 'zh-CN': '写作与整理' },
        slug: 'guides/writing-and-organizing',
        fragment: 'write',
      },
      {
        label: 'Appearance and icons',
        translations: { 'zh-CN': '外观与图标' },
        slug: 'guides/appearance',
        fragment: 'appearance',
      },
      {
        label: 'Phones and tablets',
        translations: { 'zh-CN': '手机与平板' },
        slug: 'guides/mobile',
        fragment: 'mobile',
      },
    ],
  },
  {
    label: 'Reference',
    translations: { 'zh-CN': '参考手册' },
    items: [
      {
        label: 'Settings',
        translations: { 'zh-CN': '设置' },
        slug: 'reference/settings',
        fragment: 'settings',
      },
      {
        label: 'Commands and menus',
        translations: { 'zh-CN': '命令与菜单' },
        slug: 'reference/commands-and-menus',
        fragment: 'commands',
      },
      {
        label: 'Limits and privacy',
        translations: { 'zh-CN': '限制与隐私' },
        slug: 'reference/limits-and-privacy',
        fragment: 'state',
      },
    ],
  },
];

// Goal order is independent of sidebar order. The same fragment IDs are required
// in both languages. Only the visible Markdown between markers supplies facts.
export const knowledgeGroups = [
  { en: 'How the workspace fits together', zh: '工作区里的对象与关系', ids: ['model'] },
  { en: 'Start and capture notes', zh: '开始使用与记录笔记', ids: ['install', 'start', 'ideas', 'capture'] },
  { en: 'Find files and compare results', zh: '查找资料与对照结果',
    ids: ['navigate', 'properties', 'query', 'streams', 'browse', 'tasks', 'todo', 'followup'] },
  { en: 'Collect and revisit notes', zh: '汇集与回顾笔记', ids: ['organize', 'boxes', 'links', 'review'] },
  { en: 'Write and reorganize files', zh: '写作与整理文件', ids: ['draft', 'write', 'mobile'] },
  { en: 'Customize, troubleshoot and restore', zh: '调整、排查与恢复',
    ids: ['appearance', 'settings', 'commands', 'state'] },
];
