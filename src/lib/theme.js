// Day / night theme. The visitor's choice is saved; until they choose, the site follows their system
// setting. index.html applies the theme before the first paint using the same storage key, which
// keeps the 'day' / 'night' values of the previous version of the site.
import { useEffect, useSyncExternalStore } from 'react';

const KEY = 'portfolio-theme';
const COLORS = { light: '#f5f8fb', dark: '#050b10' };
const media = typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)') : null;
const listeners = new Set();

function saved() {
    try {
        const value = localStorage.getItem(KEY);
        if (value === 'night') return 'dark';
        if (value === 'day') return 'light';
        return null;
    } catch {
        return null;
    }
}

function current() {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function apply(theme) {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLORS[theme]);
    listeners.forEach((fn) => fn());
}

/**
 * Switches theme. With `origin` (a click position) and View Transitions support, the new theme is
 * revealed as a circle growing from that point; otherwise it changes instantly.
 */
export function setTheme(theme, origin) {
    try {
        localStorage.setItem(KEY, theme === 'dark' ? 'night' : 'day');
    } catch {
        // Storage is unavailable in some private modes; the theme still applies for this visit.
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!origin || reduce || !document.startViewTransition) {
        apply(theme);
        return;
    }
    const { x, y } = origin;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = document.startViewTransition(() => apply(theme));
    transition.ready.then(() => {
        document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 650, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
        );
    });
}

function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}

/** The active theme ('light' | 'dark'), kept in sync with the toggle and the system setting. */
export function useTheme() {
    const theme = useSyncExternalStore(subscribe, current, () => 'light');
    useEffect(() => {
        if (!media) return undefined;
        const onSystem = () => {
            if (!saved()) apply(media.matches ? 'dark' : 'light');
        };
        media.addEventListener('change', onSystem);
        return () => media.removeEventListener('change', onSystem);
    }, []);
    return theme;
}
