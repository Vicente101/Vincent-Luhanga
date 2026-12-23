import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, wrap } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { technologyStack } from '../../content/site';
import Icon from '../ui/Icon';
import { SplitWords } from '../ui/Reveal';
import TechGlyph from './TechGlyph';

// The second row starts halfway through the list, so the same names never sit one above the other.
const half = Math.ceil(technologyStack.length / 2);
const ROWS = [
    { items: technologyStack, speed: -38 },
    { items: [...technologyStack.slice(half), ...technologyStack.slice(0, half)], speed: 30 },
];

/**
 * The stack as two rows of tiles drifting in opposite directions. Scrolling speeds them up, and
 * scrolling back up turns them round. A row stops under the pointer, the button stops both, and
 * with reduced motion the tiles stand still in a wrapped grid. Screen readers get the plain list once.
 */
export default function TechMarquee() {
    const reduce = useReducedMotion();
    const band = useRef(null);
    const inView = useInView(band, { margin: '200px 0px' });
    const [paused, setPaused] = useState(false);

    const { scrollY } = useScroll();
    const smoothVelocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
    const boost = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });

    // A soft light follows the pointer across the band.
    const follow = (event) => {
        const box = band.current.getBoundingClientRect();
        band.current.style.setProperty('--spot-x', `${event.clientX - box.left}px`);
        band.current.style.setProperty('--spot-y', `${event.clientY - box.top}px`);
    };

    return (
        <section
            ref={band}
            data-nav-theme="dark"
            onPointerMove={follow}
            className="tech-band theme-dark relative isolate overflow-hidden bg-ink-950 py-16 sm:py-20"
            aria-labelledby="stack-title"
        >
            <div className="tech-band-glow" aria-hidden="true" />
            <div className="grid-lines tech-band-grid absolute inset-0 -z-10" aria-hidden="true" />
            <div className="tech-band-spot" aria-hidden="true" />
            <span className="tech-band-beam" aria-hidden="true" />

            <div className="container-x flex items-end justify-between gap-6">
                <div className="min-w-0">
                    <p className="eyebrow text-accent">Stack</p>
                    <SplitWords id="stack-title" text="Technologies I *work with.*" className="mt-4 text-[clamp(1.75rem,3.2vw,2.6rem)] leading-tight font-bold" />
                </div>
                <div className="flex shrink-0 items-center gap-5">
                    <p className="hidden text-sm text-fg-3 sm:block">
                        <span className="font-display text-2xl font-bold text-fg tabular-nums">{technologyStack.length}</span> technologies
                    </p>
                    {!reduce && (
                        <button
                            type="button"
                            onClick={() => setPaused((p) => !p)}
                            aria-label={`${paused ? 'Play' : 'Pause'} the moving list of technologies`}
                            className="grid size-11 place-items-center text-white ring-1 ring-white/15 transition-colors duration-300 ease-in-out ring-inset hover:bg-white/10 hover:ring-white/30"
                        >
                            <Icon name={paused ? 'Play' : 'Pause'} size={18} />
                        </button>
                    )}
                </div>
            </div>

            <ul className="sr-only">
                {technologyStack.map((t) => (
                    <li key={t.id}>
                        {t.label}, {t.kind}
                    </li>
                ))}
            </ul>

            {reduce ? (
                <ul className="container-x mt-10 grid grid-cols-2 gap-2 sm:mt-12 sm:flex sm:flex-wrap sm:gap-3" aria-hidden="true">
                    {technologyStack.map((t) => (
                        <li key={t.id} className="min-w-0">
                            <Tile tech={t} still />
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="tech-band-rows mt-10 space-y-3 sm:mt-12 sm:space-y-4">
                    {ROWS.map((row, i) => (
                        <Row key={i} items={row.items} speed={row.speed} boost={boost} running={inView && !paused} />
                    ))}
                </div>
            )}
        </section>
    );
}

/** One endless row: the list twice over, moved by hand each frame and wrapped at the width of one copy. */
function Row({ items, speed, boost, running }) {
    const copy = useRef(null);
    const width = useRef(0);
    const hovered = useRef(false);
    const direction = useRef(1);
    const x = useMotionValue(0);

    useEffect(() => {
        const observer = new ResizeObserver(([entry]) => {
            width.current = entry.target.offsetWidth;
        });
        observer.observe(copy.current);
        return () => observer.disconnect();
    }, []);

    useAnimationFrame((_, delta) => {
        if (!running || hovered.current || !width.current) return;
        const b = boost.get();
        if (b < 0) direction.current = -1;
        else if (b > 0) direction.current = 1;
        let move = direction.current * speed * (delta / 1000);
        move += move * Math.abs(b);
        x.set(wrap(-width.current, 0, x.get() + move));
    });

    const list = (ref) => (
        <ul ref={ref} className="flex shrink-0" aria-hidden="true">
            {items.map((t) => (
                <li key={t.id} className="px-1.5 sm:px-2">
                    <Tile tech={t} />
                </li>
            ))}
        </ul>
    );

    return (
        <div onPointerEnter={() => (hovered.current = true)} onPointerLeave={() => (hovered.current = false)}>
            <motion.div className="flex w-max will-change-transform" style={{ x }}>
                {list(copy)}
                {list(null)}
            </motion.div>
        </div>
    );
}

/**
 * A technology: its glyph on a tinted plate, its name, and what kind of thing it is. `still` tiles
 * (the reduced-motion grid) are compact on phones, two to a row, and their words may wrap.
 */
function Tile({ tech, still = false }) {
    const nowrap = still ? 'sm:whitespace-nowrap' : 'whitespace-nowrap';
    return (
        <div
            className={`tech-tile relative flex items-center sm:gap-4 sm:py-3.5 sm:pr-7 sm:pl-3.5 ${still ? 'h-full gap-3 py-2.5 pr-3 pl-2.5' : 'gap-4 py-3 pr-6 pl-3'}`}
            style={{ '--tile': tech.color }}
        >
            <span className={`tech-tile-plate relative grid shrink-0 place-items-center sm:size-12 ${still ? 'size-10' : 'size-11'}`} style={{ color: tech.color }}>
                <svg viewBox="0 0 48 48" className="tech-glyph" style={{ '--glyph': '24px' }}>
                    <TechGlyph type={tech.id} />
                </svg>
            </span>
            <span className="relative flex min-w-0 flex-col">
                <span className={`font-display font-semibold text-white sm:text-lg ${still ? 'text-sm' : 'text-base'} ${nowrap}`}>{tech.label}</span>
                <span className={`mt-0.5 text-[0.6875rem] font-semibold tracking-[0.16em] text-white/50 uppercase ${nowrap}`}>{tech.kind}</span>
            </span>
        </div>
    );
}
