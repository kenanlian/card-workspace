import { existsSync } from 'node:fs';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { visit } from 'unist-util-visit';

const DOCS_ROOT = resolve('src/content/docs');

function normalizeBase(value) {
  if (typeof value !== 'string' || value === '/') return '';
  return `/${value.replace(/^\/+|\/+$/g, '')}`;
}

export function resolveDocLink(url, sourcePath) {
  const sourceDirectory = dirname(resolve(sourcePath));
  const match = url.match(/^([^?#]+\.md)(\?[^#]*)?(#.*)?$/i);
  if (match == null || match[1].startsWith('/') || /^[a-z][a-z\d+.-]*:/i.test(match[1])) {
    return;
  }

  let sourceRelativeTarget;
  try {
    sourceRelativeTarget = decodeURIComponent(match[1]);
  } catch {
    throw new Error(`Invalid URL encoding in documentation link: ${url}`);
  }

  const targetPath = resolve(sourceDirectory, sourceRelativeTarget);
  const targetFromDocsRoot = relative(DOCS_ROOT, targetPath);
  if (
    targetFromDocsRoot === ''
    || targetFromDocsRoot === '..'
    || targetFromDocsRoot.startsWith(`..${sep}`)
    || isAbsolute(targetFromDocsRoot)
  ) {
    throw new Error(`Documentation link escapes src/content/docs: ${url}`);
  }
  if (!existsSync(targetPath)) {
    throw new Error(`Documentation link target does not exist: ${url}`);
  }

  const sourceSlug = targetFromDocsRoot.slice(0, -3).split(sep).join('/');
  const slug = sourceSlug === 'index'
    ? ''
    : sourceSlug.endsWith('/index')
      ? sourceSlug.slice(0, -6)
      : sourceSlug;
  return { slug, query: match[2] ?? '', hash: match[3] ?? '' };
}

/**
 * Keep authored documentation links useful inside an Obsidian vault while
 * emitting Starlight's directory-style routes for the website.
 *
 * Author:  [Navigation](./navigation.md)
 * Website: /card-workspace/en/guides/navigation/
 */
export default function remarkObsidianLinks(options = {}) {
  const base = normalizeBase(options.base);

  return (tree, file) => {
    if (typeof file?.path !== 'string') return;

    visit(tree, ['link', 'definition'], (node) => {
      const target = resolveDocLink(node.url, file.path);
      if (!target) return;

      const { slug, query, hash } = target;
      const route = slug.length > 0 ? `${base}/${slug}/` : `${base}/`;
      node.url = `${route}${query}${hash}`;
    });
  };
}
