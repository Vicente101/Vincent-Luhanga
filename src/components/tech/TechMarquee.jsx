import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, wrap } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { technologyStack } from '../../content/site';
import Icon from '../ui/Icon';
import { SplitWords } from '../ui/Reveal';
import TechGlyph from './TechGlyph';

// What the software is built with goes in the first row; the data, tools and AI around it in the second.
// Every technology appears in exactly one row, so the two rows never show the same name.
const BUILT_WITH = new Set(['Language', 'UI library', 'Framework', 'CSS framework', 'Styling', 'Markup']);
const ROWS = [
    { items: technologyStack.filter((t) => BUILT_WITH.has(t.kind)), speed: -44 },
    { items: technologyStack.filter((t) => !BUILT_WITH.has(t.kind)), speed: 34, outline: true },
];

/**
 * The stack as two lines of large type drifting in opposite directions: the first solid, the second
 * in outline. Scrolling speeds them up, and scrolling back up turns them round. A name takes on its
 * own colour under the pointer, a line stops while the pointer is on it, the button stops both, and
 * with reduced motion the names stand still. Screen readers get the plain list once.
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
            className="tech-band theme-dark relative isolate overflow-hidden bg-ink-950 py-16 sm:py-24"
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
                <div className="container-x mt-12 space-y-5 font-display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-none font-bold tracking-tight sm:mt-14" aria-hidden="true">
                    {ROWS.map((row, i) => (
                        <ul key={i} className="flex flex-wrap items-center gap-x-[0.9em] gap-y-4">
                            {row.items.map((t) => (
                                <li key={t.id}>
                                    <Name tech={t} outline={row.outline} />
                                </li>
                            ))}
                        </ul>
                    ))}
                </div>
            ) : (
                <div className="tech-band-rows mt-12 font-display text-[clamp(2.1rem,5vw,4.25rem)] leading-none font-bold tracking-tight sm:mt-16">
                    {ROWS.map((row, i) => (
                        <Row key={i} items={row.items} outline={row.outline} speed={row.speed} boost={boost} running={inView && !paused} />
                    ))}
                </div>
            )}
        </section>
    );
}

/** One endless line: the list three times over, moved by hand each frame and wrapped at the width of one copy. */
function Row({ items, outline, speed, boost, running }) {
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

    return (
        <div className="py-[0.14em]" onPointerEnter={() => (hovered.current = true)} onPointerLeave={() => (hovered.current = false)}>
            <motion.div className="flex w-max will-change-transform" style={{ x }}>
                {[0, 1, 2].map((k) => (
                    <ul key={k} ref={k === 0 ? copy : undefined} className="flex shrink-0 items-center" aria-hidden="true">
                        {items.map((t) => (
                            <li key={t.id} className="flex items-center">
                                <Name tech={t} outline={outline} />
                                <Slash />
                            </li>
                        ))}
                    </ul>
                ))}
            </motion.div>
        </div>
    );
}

/** A technology's glyph in its own colour, then its name, solid or in outline. */
function Name({ tech, outline = false }) {
    return (
        <span className="tech-name flex items-center gap-[0.32em]" style={{ '--tile': tech.color }}>
            <svg viewBox="0 0 48 48" className="tech-glyph tech-name-glyph" style={{ '--glyph': '0.78em', color: tech.color }}>
                <TechGlyph type={tech.id} />
            </svg>
            <span className={`tech-name-text ${outline ? 'tech-name-outline' : ''}`}>{tech.label}</span>
        </span>
    );
}

/** A thin slash between names, so a line reads like a path: JavaScript / TypeScript / React. */
function Slash() {
    return (
        <svg viewBox="0 0 12 40" className="tech-slash" aria-hidden="true">
            <path d="M10 2 2 38" />
        </svg>
    );
}
