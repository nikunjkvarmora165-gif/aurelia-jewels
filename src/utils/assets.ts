/**
 * Resolves root-relative local asset paths (such as "/src/assets/images/...")
 * against Vite's configured BASE_URL so the site works seamlessly at both "/"
 * (AI Studio / custom domain) and subpaths like "/aurelia-jewels/" (GitHub Pages).
 */
export function resolveAssetPath(
  src: string,
  baseUrl: string = import.meta.env?.BASE_URL ?? '/'
): string {
  if (!src) return src;
  if (
    src.startsWith('http://') ||
    src.startsWith('https://') ||
    src.startsWith('data:') ||
    src.startsWith('blob:')
  ) {
    return src;
  }

  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  if (src.startsWith('/')) {
    if (normalizedBase !== '/' && src.startsWith(normalizedBase)) {
      return src;
    }
    return `${normalizedBase}${src.slice(1)}`;
  }

  return `${normalizedBase}${src}`;
}
