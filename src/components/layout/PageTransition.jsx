import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { isSplashDone } from '../../lib/splash';
import { EASE_STRONG as EASE } from '../../lib/motion';
import { Monogram } from '../brand/Monogram';

/**
 * Curtain page transition. On leaving a page a panel in the page colour rises from the bottom to
 * cover it; the next page enters with that panel lifting off the top. The first page skips the
 * curtain, because the boot splash already covers it. With reduced motion the page simply swaps.
 */
export default function PageTransition({ children }) {
    const [first] = useState(() => !isSplashDone());
    const reduce = useReducedMotion();
    if (reduce) return children;
    return (
        <>
            {children}
            {/* covers the old page on exit */}
            <motion.div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-[60] grid place-items-center bg-canvas-alt text-fg"
                initial={{ y: '100%', visibility: 'hidden' }}
                animate={{ y: '100%', visibility: 'hidden' }}
                exit={{ y: '0%', visibility: 'visible' }}
                transition={{ duration: 0.6, ease: EASE }}
            >
                <Monogram className="size-14" />
            </motion.div>
            {/* reveals the new page on enter */}
            <motion.div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-[60] grid place-items-center bg-canvas-alt text-fg"
                initial={first ? { y: '-100%', visibility: 'hidden' } : { y: '0%', visibility: 'visible' }}
                animate={{ y: '-100%', visibility: 'hidden' }}
                exit={{ y: '-100%', visibility: 'hidden' }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
            >
                <Monogram className="size-14" />
            </motion.div>
        </>
    );
}
