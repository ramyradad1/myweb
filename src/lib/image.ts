export function isOptimizableImage(url: string | null | undefined): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) {
    return !trimmed.toLowerCase().endsWith('.svg');
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return false;
    if (parsed.pathname.toLowerCase().endsWith('.svg')) return false;
    return (
      parsed.hostname === 'images.unsplash.com' ||
      parsed.hostname === 'images.pexels.com' ||
      parsed.hostname === 'technify.blog' ||
      parsed.hostname.endsWith('.supabase.co')
    );
  } catch {
    return false;
  }
}
