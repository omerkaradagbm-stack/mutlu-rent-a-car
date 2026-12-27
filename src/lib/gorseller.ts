import type { ImageMetadata } from 'astro';

const dosyalar = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/araclar/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

/** Dosya yoksa undefined döner, bileşenler bu durumda yer tutucu gösterir. */
export function gorselBul(ad: string): ImageMetadata | undefined {
  const yol = Object.keys(dosyalar).find((y) => y.replace(/^.*\/|\.\w+$/g, '') === ad);
  return yol ? dosyalar[yol].default : undefined;
}
