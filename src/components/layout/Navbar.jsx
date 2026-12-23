import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { config, nav } from '../../content/site';
import { useSplashDone } from '../../hooks/useSplashDone';
import { EASE } from '../../lib/motion';
import { Link, useRouter } from '../../lib/router';
import { Wordmark } from '../brand/Monogram';
import Button from '../ui/Button';
import RollText from '../ui/RollText';
import ThemeToggle from '../ui/ThemeToggle';
import MobileMenu from './MobileMenu';

/**
 * Full-width navigation bar.
 * - Transparent over the top of the page; once scrolled it becomes a solid bar with a hairline.
 * - Hides while scrolling down and eases back in on the first scroll up.
 * - The active page is marked by a short line that slides from link to link; hovering a link rolls
 *   its label and draws a line in under it.
 * - Follows the day/night theme. Over sections that are always dark (marked `data-nav-theme="dark"`,
 *   such as the hero and footer) it switches to its dark styling so it stays legible.
 */
export default function Navbar() {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [overDark, setOverDark] = useState(false);
    const [open, setOpen] = useState(false);
    const barRef = useRef(null);
    const headerRef = useRef(null);
    const splashDone = useSplashDone();
    const { location } = useRouter();

    const readSection = () => {
        const bar = barRef.current;
        const header = headerRef.current;
        if (!bar || !header) return;
        // Probe where the bar rests (it is fixed to the top), not where it is now: while it slides in
        // or is hidden above the page, its current position is off screen and would find nothing.
        const under = document
            .elementsFromPoint(window.innerWidth / 2, bar.offsetHeight / 2)
            .find((el) => !header.contains(el) && el.closest('[data-nav-theme]'));
        setOverDark(under?.closest('[data-nav-theme]')?.getAttribute('data-nav-theme') === 'dark');
    };

    // Hit-testing what lies under the bar forces a layout, so while scrolling it runs at most every
    // 100ms (and once more when scrolling stops) rather than on every frame.
    const readTimer = useRef(0);
    const readSoon = () => {
        if (readTimer.current) return;
        readTimer.current = setTimeout(() => {
            readTimer.current = 0;
            readSection();
        }, 100);
    };
    useEffect(() => () => clearTimeout(readTimer.current), []);

    useMotionValueEvent(scrollY, 'change', (y) => {
        const prev = scrollY.getPrevious() ?? 0;
        setScrolled(y > 40);
        setHidden(y > 160 && y > prev && !open);
        readSoon();
    });

    // Re-check after a page change and once the splash lifts (the page under the bar can change
    // without any scrolling), and on resize.
    useEffect(() => {
        setOpen(false);
        const timers = [0, 150, 900, 1600].map((ms) => setTimeout(readSection, ms));
        window.addEventListener('resize', readSection);
        return () => {
            timers.forEach(clearTimeout);
            window.removeEventListener('resize', readSection);
        };
    }, [location.path, splashDone]);

    const forceDark = overDark && !open;
    const solid = scrolled || open;

    return (
        <>
            <motion.header
                ref={headerRef}
                className="fixed inset-x-0 top-0 z-50"
                initial={{ y: -100, opacity: 0 }}
                animate={splashDone ? { y: hidden ? -100 : 0, opacity: 1 } : { y: -100, opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: splashDone && !scrolled ? 0.45 : 0 }}
            >
                <div
                    ref={barRef}
                    className={`relative text-fg transition-[background-color,border-color] duration-500 ease-in-out ${forceDark ? 'theme-dark' : ''} ${
                        solid ? 'border-b border-line bg-canvas' : 'border-b border-transparent'
                    }`}
                >
                    <div
                        className={`container-x grid grid-cols-[1fr_auto] items-center gap-4 transition-[height] duration-500 ease-in-out lg:grid-cols-[1fr_auto_1fr] ${
                            solid ? 'h-16' : 'h-18 sm:h-22'
                        }`}
                    >
                        <Link to="/" className="justify-self-start outline-offset-8" aria-label="Vincent Luhanga, home" onClick={() => setOpen(false)}>
                            <Wordmark markClassName={`transition-[width,height] duration-500 ease-in-out ${solid ? 'size-8' : 'size-9 sm:size-10'}`} />
                        </Link>

                        <nav aria-label="Main" className="hidden h-full lg:block">
                            <ul className="flex h-full items-stretch">
                                {nav.map((item) => {
                                    const active = location.path === item.to;
                                    return (
                                        <li key={item.to}>
                                            <Link
                                                to={item.to}
                                                aria-current={active ? 'page' : undefined}
                                                className="group relative flex h-full items-center px-4 text-[0.93rem] font-medium whitespace-nowrap xl:px-5"
                                            >
                                                <span className="relative">
                                                    <RollText className={active ? 'text-fg' : 'text-fg-2 transition-colors duration-300 ease-in-out group-hover:text-fg'}>
                                                        {item.label}
                                                    </RollText>
                                                    {!active && (
                                                        <span
                                                            className="absolute inset-x-0 -bottom-1.5 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-in-out group-hover:scale-x-100"
                                                            aria-hidden="true"
                                                        />
                                                    )}
                                                </span>
                                                {active && (
                                                    <motion.span
                                                        layoutId="nav-active"
                                                        className="absolute inset-x-4 bottom-0 h-0.5 bg-accent-2 xl:inset-x-5"
                                                        transition={{ duration: 0.5, ease: EASE }}
                                                        aria-hidden="true"
                                                    />
                                                )}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </nav>

                        <div className="flex items-center gap-1 justify-self-end sm:gap-3">
                            <ThemeToggle />
                            <span className="hidden h-6 w-px bg-line-strong sm:block" aria-hidden="true" />
                            <Button href={config.cvUrl} download size="sm" icon="download" className="max-sm:hidden">
                                Download CV
                            </Button>
                            <MenuToggle open={open} onToggle={() => setOpen((v) => !v)} />
                        </div>
                    </div>
                </div>
            </motion.header>

            <MobileMenu open={open} onClose={() => setOpen(false)} />
        </>
    );
}

/** Two lines that rotate into a cross. Shown below the desktop breakpoint. */
function MenuToggle({ open, onToggle }) {
    return (
        <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            className="relative grid size-11 place-items-center lg:hidden"
        >
            <motion.span
                className="absolute h-[1.5px] w-5 bg-current"
                animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
                transition={{ duration: 0.45, ease: EASE }}
            />
            <motion.span
                className="absolute h-[1.5px] w-5 bg-current"
                animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
                transition={{ duration: 0.45, ease: EASE }}
            />
        </button>
    );
}
