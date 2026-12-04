export const SITE_ORIGIN = 'https://technify.blog';

export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export function articleOgImageUrl(slug: string): string {
  return `${SITE_ORIGIN}/articles/${encodeURIComponent(slug)}/opengraph-image`;
}

export function siteOgImageUrl(): string {
  return `${SITE_ORIGIN}/opengraph-image`;
}

export function ogImage(url: string, alt: string) {
  return {
    url,
    secureUrl: url,
    width: OG_IMAGE_WIDTH,
    height: OG_IMAGE_HEIGHT,
    alt,
    type: 'image/png' as const,
  };
}

export function absoluteUrl(url: string): string {
  if (url.startsWith('https://') || url.startsWith('http://')) return url;
  if (url.startsWith('//')) return `https:${url}`;
  if (url.startsWith('/')) return `${SITE_ORIGIN}${url}`;
  return url;
}

export function isRasterImage(url: string): boolean {
  return /\.(png|jpe?g|webp|gif)(?:$|[?#])/i.test(url);
}
