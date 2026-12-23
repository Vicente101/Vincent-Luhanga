// Controls the boot splash in index.html: keep it up until the monogram has drawn and the fonts are
// ready, then lift the letters away and slide the panel up. Components can wait for `splashDone` so
// their entrance animations play when the page is actually visible rather than behind the splash.
// The splash plays once per browser session; index.html hides it on later reloads.

const MIN_VISIBLE_MS = 1300; // the monogram fills in and the name settles at ~1.25s
const LEAVE_MS = 950; // the panel slides up for .8s, starting .12s after the letters lift away
const SEEN_KEY = 'vl-splash-seen';

let done = false;
const listeners = new Set();

export function isSplashDone() {
    return done;
}

export function onSplashDone(fn) {
    if (done) {
        fn();
        return () => {};
    }
    listeners.add(fn);
    return () => listeners.delete(fn);
}

function finish() {
    done = true;
    listeners.forEach((fn) => fn());
    listeners.clear();
}

export function hideSplash() {
    const el = document.getElementById('boot-splash');
    try {
        sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
        // private mode: the splash simply plays again on the next reload
    }

    if (!el || getComputedStyle(el).display === 'none') {
        el?.remove();
        finish();
        return;
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elapsed = performance.now() - (window.__splashStart ?? 0);
    const wait = reduce ? 0 : Math.max(0, MIN_VISIBLE_MS - elapsed);
    const fontsReady = document.fonts?.ready ?? Promise.resolve();

    Promise.all([fontsReady, new Promise((resolve) => setTimeout(resolve, wait))]).then(() => {
        // The loading line completes from wherever it has got to, rather than jumping.
        const line = el.querySelector('.vl-line span');
        if (line) {
            try {
                line.style.setProperty('--p', new DOMMatrixReadOnly(getComputedStyle(line).transform).a);
            } catch {
                // an unreadable transform just means the line completes from 80%
            }
        }
        el.classList.add('is-leaving');
        // Start page entrances while the panel is lifting, so the two overlap smoothly.
        setTimeout(finish, reduce ? 0 : 350);
        setTimeout(() => el.remove(), reduce ? 0 : LEAVE_MS + 50);
    });
}
