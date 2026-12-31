import type { Locale, ShotId } from '../../content/landing';

const captures = import.meta.glob<ImageMetadata>('../../assets/quiet/*/*.webp', {
  eager: true,
  import: 'default',
});

export function screenshot(locale: Locale, id: ShotId) {
  const source = captures[`../../assets/quiet/${locale}/${id}.webp`];
  if (!source) throw new Error(`Missing landing screenshot: ${locale}/${id}.webp`);
  return source;
}
