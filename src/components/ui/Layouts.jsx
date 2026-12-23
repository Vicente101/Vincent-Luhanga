import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useId, useRef, useState } from 'react';
import { EASE } from '../../lib/motion';
import { Link } from '../../lib/router';
import Icon from './Icon';

/*
  Section layouts, rebuilt from free component libraries. Square corners, no gradients, no icons on
  cards. Every transition eases in and out.
  - DirectionGrid: Aceternity UI "Features Section With Hover Effects" (hairline grid, an accent bar
    that grows beside the title) with "Direction Aware Hover": a dark panel slides in from the edge
    the pointer crossed and leaves the way it went, filling the cell.
  - ProcessRail: numbered steps joined by a line that draws itself as you scroll (Aceternity UI
    "Timeline", laid out across the page).
*/

/* -------------------------------------------------------------------------- Direction grid */

// Where the artwork waits off the cell, for each edge the pointer can cross.
const OFF = { top: { x: '0%', y: '-100%' }, right: { x: '100%', y: '0%' }, bottom: { x: '0%', y: '100%' }, left: { x: '-100%', y: '0%' } };
const SLIDE = { duration: 0.7, ease: EASE };

/** The edge of `el` nearest to the pointer, so the artwork can follow the pointer in and out. */
function nearestEdge(event, el) {
    const r = el.getBoundingClientRect();
    const dx = (event.clientX - r.left) / r.width - 0.5;
    const dy = (event.clientY - r.top) / r.height - 0.5;
    if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? 'right' : 'left';
    return dy > 0 ? 'bottom' : 'top';
}

/**
 * Hairline grid of link cells, each led by its media (a recording, logo stage or artwork). On large
 * screens a dark panel slides in from the edge the pointer crossed and leaves through the edge it
 * exits, so the copy turns white over it; an accent bar grows beside the title.
 * `items`: { to, label, eyebrow, summary, meta, media }.
 *
 * One link covers the whole cell and takes its name from the title; the copy above it ignores the
 * pointer so every click lands on the link. Only the media's own controls (a video's pause button)
 * take clicks, sitting above the link.
 */
export function DirectionGrid({ items, className = '' }) {
    return (
        <ul className={`grid border-t border-l border-line ${className}`}>
            {items.map((item, i) => (
                <DirectionCell key={item.to} item={item} i={i} />
            ))}
        </ul>
    );
}

function DirectionCell({ item, i }) {
    const reduce = useReducedMotion();
    const [on, setOn] = useState(false);
    // Motion values rather than `initial`, so the artwork always starts off the cell.
    const x = useMotionValue('0%');
    const y = useMotionValue('100%');
    const opacity = useMotionValue(1);

    const show = (edge) => {
        setOn(true);
        if (reduce) {
            x.set('0%');
            y.set('0%');
            opacity.set(0);
            animate(opacity, 1, SLIDE);
            return;
        }
        opacity.set(1);
        x.set(OFF[edge].x);
        y.set(OFF[edge].y);
        animate(x, '0%', SLIDE);
        animate(y, '0%', SLIDE);
    };
    const hide = (edge) => {
        setOn(false);
        if (reduce) {
            animate(opacity, 0, SLIDE);
            return;
        }
        animate(x, OFF[edge].x, SLIDE);
        animate(y, OFF[edge].y, SLIDE);
    };

    const tone = (rest, lit) => `transition-colors duration-500 ease-in-out ${on ? lit : rest}`;
    const titleId = `${useId()}-title`;

    return (
        <li
            onMouseEnter={(e) => show(nearestEdge(e, e.currentTarget))}
            onMouseLeave={(e) => hide(nearestEdge(e, e.currentTarget))}
            onFocus={() => show('bottom')}
            onBlur={() => hide('bottom')}
            data-lit={on || undefined}
            className="relative isolate flex flex-col overflow-hidden border-r border-b border-line p-5 sm:p-7 lg:p-8"
        >
            <motion.div aria-hidden="true" style={{ x, y, opacity }} className="absolute inset-0 -z-10 hidden bg-ink-900 will-change-[transform,opacity] lg:block" />
            <Link to={item.to} aria-labelledby={titleId} className="absolute inset-0 -outline-offset-2" />

            <div className="pointer-events-none contents">
                {item.media && <div className="relative z-10 mb-8 sm:mb-9 [&_button]:pointer-events-auto">{item.media}</div>}

                <div className="flex items-center justify-between gap-4 sm:px-1">
                    <span className={`eyebrow flex items-center gap-3 ${tone('text-fg-3', 'text-brand-300')}`}>
                        <span className="font-display font-bold tabular-nums">0{i + 1}</span>
                        <span className="h-px w-6 bg-current" aria-hidden="true" />
                        {item.eyebrow}
                    </span>
                    <Icon
                        name="ArrowRight"
                        size={20}
                        className={`shrink-0 transition-[rotate,color] duration-500 ease-in-out ${on ? 'rotate-0 text-white' : 'rotate-45 text-fg-3'}`}
                    />
                </div>

                {/* The bar on the cell's left edge is level with the title's first line */}
                <div className="relative mt-6 text-[clamp(1.6rem,2.3vw,2.15rem)] sm:px-1">
                    <span
                        aria-hidden="true"
                        className={`absolute top-[0.54em] -left-5 w-[3px] -translate-y-1/2 transition-[height,background-color] duration-500 ease-in-out sm:-left-7 lg:-left-8 ${
                            on ? 'h-[1.5em] bg-brand-300' : 'h-[0.8em] bg-line-strong'
                        }`}
                    />
                    <h3 id={titleId} className={`leading-[1.08] font-bold tracking-tight transition-[translate,color] duration-500 ease-in-out ${on ? 'translate-x-2 text-white' : 'text-fg'}`}>
                        {item.label}
                    </h3>
                </div>
                <p className={`mt-4 max-w-md leading-relaxed sm:px-1 ${tone('text-fg-2', 'text-white/85')}`}>{item.summary}</p>
                <p className={`mt-auto pt-7 text-xs font-semibold tracking-[0.12em] uppercase sm:px-1 ${tone('text-fg-3', 'text-white/65')}`}>{item.meta}</p>
            </div>
        </li>
    );
}

/* ---------------------------------------------------------------------------- Process rail */

/**
 * Numbered steps; the line between them draws as you scroll, in both directions. Down the left on
 * small screens, across the page on large ones. `steps`: { title, eyebrow, body }.
 */
export function ProcessRail({ steps, className = '' }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] });
    return (
        <ol ref={ref} className={`relative grid gap-12 pl-14 lg:grid-cols-4 lg:gap-0 lg:pl-0 ${className}`}>
            <span className="absolute top-0 bottom-0 left-[1.15rem] w-px bg-line lg:hidden" aria-hidden="true">
                <motion.span className="block size-full origin-top bg-accent-2" style={{ scaleY: scrollYProgress }} />
            </span>
            <span className="absolute top-[1.15rem] right-0 left-0 hidden h-px bg-line lg:block" aria-hidden="true">
                <motion.span className="block size-full origin-left bg-accent-2" style={{ scaleX: scrollYProgress }} />
            </span>
            {steps.map((step, i) => (
                <RailStep key={step.title} step={step} i={i} n={steps.length} progress={scrollYProgress} />
            ))}
        </ol>
    );
}

/* --------------------------------------------------------------------------- Timeline rail */

/**
 * A vertical timeline: a line down the left draws as you scroll and each entry's numbered marker
 * fills as the line reaches it. `render(item, i)` draws an entry's content.
 */
export function TimelineRail({ items, render, getKey = (_, i) => i, className = '' }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 65%'] });
    return (
        <ol ref={ref} className={`relative pl-14 sm:pl-20 ${className}`}>
            <span className="absolute top-0 bottom-0 left-[1.15rem] w-px bg-line" aria-hidden="true">
                <motion.span className="block size-full origin-top bg-accent-2" style={{ scaleY: scrollYProgress }} />
            </span>
            {items.map((item, i) => (
                <TimelineEntry key={getKey(item, i)} i={i} n={items.length} progress={scrollYProgress}>
                    {render(item, i)}
                </TimelineEntry>
            ))}
        </ol>
    );
}

function TimelineEntry({ i, n, progress, children }) {
    const at = n > 1 ? i / n : 0;
    // The marker fills the moment the line reaches it (a short CSS fade), never half-way.
    const fill = useTransform(progress, (v) => (v >= at ? 1 : 0));
    return (
        <li className="relative">
            <span className="absolute top-0 -left-14 grid size-[2.3rem] place-items-center bg-canvas font-display text-sm font-bold tabular-nums ring-1 ring-line-strong sm:-left-20">
                <span>0{i + 1}</span>
                <motion.span className="absolute inset-0 grid place-items-center bg-primary text-on-primary transition-opacity duration-300 ease-in-out" style={{ opacity: fill }} aria-hidden="true">
                    0{i + 1}
                </motion.span>
            </span>
            {children}
        </li>
    );
}

function RailStep({ step, i, n, progress }) {
    const at = n > 1 ? i / (n - 1) : 0;
    // The marker fills the moment the line reaches it (a short CSS fade), never half-way.
    const fill = useTransform(progress, (v) => (v >= at - 0.02 ? 1 : 0));
    return (
        <li className="relative lg:pr-10">
            <span className="absolute top-0 -left-14 grid size-[2.3rem] place-items-center bg-canvas font-display text-sm font-bold tabular-nums ring-1 ring-line-strong lg:relative lg:left-0">
                <span>0{i + 1}</span>
                {/* The filled state carries its own number, in the colour that reads on the fill */}
                <motion.span className="absolute inset-0 grid place-items-center bg-primary text-on-primary transition-opacity duration-300 ease-in-out" style={{ opacity: fill }} aria-hidden="true">
                    0{i + 1}
                </motion.span>
            </span>
            <h3 className="mt-1 text-2xl font-bold tracking-tight lg:mt-8">{step.title}</h3>
            {step.eyebrow && <p className="eyebrow mt-2 text-accent">{step.eyebrow}</p>}
            <p className="mt-3 max-w-xs leading-relaxed text-fg-2">{step.body}</p>
        </li>
    );
}
