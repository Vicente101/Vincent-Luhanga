import { useEffect } from 'react';
import { SITE_URL } from '../content/site';
import { useRouter } from '../lib/router';

function setMeta(attr, key, value) {
    document.head.querySelector(`meta[${attr}="${key}"]`)?.setAttribute('content', value);
}

/**
 * Sets the page title, description, canonical address and social preview text for the current page,
 * so each page is indexed under its own address rather than as a copy of the home page.
 */
export function usePageMeta({ title, description, noindex = false }) {
    const { location } = useRouter();

    useEffect(() => {
        const url = `${SITE_URL}${location.path === '/' ? '/' : location.path}`;
        document.title = title;
        setMeta('name', 'description', description);
        setMeta('property', 'og:title', title);
        setMeta('property', 'og:description', description);
        setMeta('property', 'og:url', url);
        setMeta('name', 'twitter:title', title);
        setMeta('name', 'twitter:description', description);
        document.head.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
        // Missing pages ask search engines to skip them, so they never compete with the real pages.
        setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
    }, [title, description, noindex, location.path]);
}
