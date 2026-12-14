/**
 * Determines whether a configured URL, email, or file path has a real value
 * rather than being left blank as an editable placeholder.
 */
export function isConfiguredValue(value?: string): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && !trimmed.startsWith('TODO:');
}

/**
 * Formats an email address into a mailto URI when configured.
 */
export function getMailtoHref(email?: string): string | undefined {
  if (!isConfiguredValue(email)) return undefined;
  return email.startsWith('mailto:') ? email : `mailto:${email}`;
}

/**
 * Formats an external URL for clean UI display by stripping protocol, www, and trailing slash.
 */
export function formatDisplayUrl(url: string): string {
  return url
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/$/, '');
}

/**
 * Resolves a public asset path against Vite's configured BASE_URL
 * so root-relative assets work on both `/` and subpath deployments (e.g. GitHub Pages).
 */
export function resolveAssetPath(path: string): string {
  if (!path) return '';
  if (/^(https?:|mailto:|data:)/i.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}
