/*
  Shared motion settings. Everything eases in and eases out: it starts gently and settles gently.
  Scroll reveals also play in reverse when an element leaves the screen, so the page animates the
  same way whichever direction it is scrolled. The CSS side uses the same curve (--ease-in-out).
*/
export const EASE = [0.65, 0, 0.35, 1];

/** A stronger in-out curve for large moves: page curtain, menu, panels. */
export const EASE_STRONG = [0.76, 0, 0.24, 1];

/** Viewport settings for scroll reveals: play when entering, reverse when leaving. */
export const IN_VIEW = { once: false, margin: '-5% 0px -10% 0px' };

// Which way the page last scrolled. Content leaving while you scroll down exits upwards and comes
// back down from above when you scroll up; content leaving while you scroll up exits downwards and
// rises again from below. Before any scrolling, content waits below the fold.
let lastY = typeof window === 'undefined' ? 0 : window.scrollY;
let scrollingDown = false;
if (typeof window !== 'undefined') {
    window.addEventListener(
        'scroll',
        () => {
            const y = window.scrollY;
            if (y !== lastY) scrollingDown = y > lastY;
            lastY = y;
        },
        { passive: true },
    );
}

/** -1 if something leaving the screen now should exit upwards, 1 if downwards. */
export const exitDirection = () => (scrollingDown ? -1 : 1);
