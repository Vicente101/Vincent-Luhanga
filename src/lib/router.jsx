// A small client-side router: the site has four pages, so it needs no routing library. It works
// under Vite's base path (GitHub Pages serves the site from /Vincent-Luhanga/) and picks up the
// ?path= hand-off from public/404.html, which GitHub Pages serves for deep links.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { basePath, normalizeRoutePath, routeHref } from './paths';

// Older addresses that still work: /capabilities was folded into the home page, /work is now /projects.
const ALIASES = { '/capabilities': '/', '/work': '/projects', '/index.html': '/' };
const resolve = (path) => ALIASES[path] ?? path;

function readLocation() {
    const redirected = new URLSearchParams(window.location.search).get('path');
    let path;
    if (redirected) {
        path = normalizeRoutePath(redirected);
    } else {
        const { pathname } = window.location;
        const local = basePath && (pathname === basePath || pathname.startsWith(`${basePath}/`))
            ? pathname.slice(basePath.length) || '/'
            : pathname;
        path = normalizeRoutePath(local);
    }

    const resolved = resolve(path);
    const { hash } = window.location;
    if (redirected || resolved !== path) {
        window.history.replaceState({}, '', `${routeHref(resolved)}${hash}`);
    }
    return { path: resolved, hash, key: 0 };
}

const RouterContext = createContext(null);

export function RouterProvider({ children }) {
    const [location, setLocation] = useState(readLocation);
    const current = useRef(location);
    current.current = location;

    useEffect(() => {
        const previous = window.history.scrollRestoration;
        window.history.scrollRestoration = 'manual';
        const onPop = () => setLocation({ ...readLocation(), key: Date.now() });
        window.addEventListener('popstate', onPop);
        return () => {
            window.removeEventListener('popstate', onPop);
            window.history.scrollRestoration = previous;
        };
    }, []);

    /** Goes to '/projects', '/projects#munda' or '#top' (a hash alone stays on the current page). */
    const navigate = useCallback((to) => {
        const [rawPath = '', rawHash = ''] = String(to).split('#');
        const path = rawPath ? resolve(normalizeRoutePath(rawPath)) : current.current.path;
        const hash = rawHash ? `#${rawHash}` : '';
        const href = `${routeHref(path)}${hash}`;
        if (href !== `${window.location.pathname}${window.location.hash}`) {
            window.history.pushState({}, '', href);
        }
        setLocation({ path, hash, key: Date.now() });
    }, []);

    const value = useMemo(() => ({ location, navigate }), [location, navigate]);
    return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
    return useContext(RouterContext);
}

/**
 * An in-app link. It renders a real href, so opening in a new tab and copying the address still
 * work; a plain click navigates without reloading the page.
 */
export function Link({ to, onClick, children, ...rest }) {
    const { navigate } = useRouter();
    const handleClick = (event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        navigate(to);
    };
    return (
        <a href={routeHref(to)} onClick={handleClick} {...rest}>
            {children}
        </a>
    );
}
