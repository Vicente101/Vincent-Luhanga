// Addresses that respect Vite's base path: "/" on Netlify, "/Vincent-Luhanga/" on GitHub Pages.

const baseUrl = import.meta.env.BASE_URL || '/';
const normalizedBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

/** The base path without its trailing slash: '' at the domain root, '/Vincent-Luhanga' on GitHub Pages. */
export const basePath = normalizedBaseUrl === '/' ? '' : normalizedBaseUrl.replace(/\/$/, '');

/** URL of a file in public/, e.g. assetUrl('cover.jpg'). Absolute and special URLs are left alone. */
export function assetUrl(path) {
    if (!path || /^(https?:|data:|mailto:|tel:|#)/.test(path)) return path;
    return `${normalizedBaseUrl}${String(path).replace(/^\/+/, '')}`;
}

/** '/projects/' or 'projects?x#y' → '/projects'. */
export function normalizeRoutePath(path) {
    const cleaned = String(path || '/').split(/[?#]/)[0];
    const prefixed = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
    const withoutTrailingSlash = prefixed.length > 1 ? prefixed.replace(/\/+$/, '') : prefixed;
    return withoutTrailingSlash || '/';
}

/** The href for an in-app route, with an optional #hash: routeHref('/projects#munda'). */
export function routeHref(to) {
    const [rawPath, rawHash] = String(to || '/').split('#');
    const routePath = normalizeRoutePath(rawPath);
    const hash = rawHash ? `#${rawHash}` : '';
    if (!basePath) return `${routePath}${hash}`;
    return `${routePath === '/' ? `${basePath}/` : `${basePath}${routePath}`}${hash}`;
}
