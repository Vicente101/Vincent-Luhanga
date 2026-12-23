import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { useSplashDone } from '../../hooks/useSplashDone';
import { EASE, IN_VIEW, exitDirection } from '../../lib/motion';

/** Splits text into words; *asterisks* may wrap one word or several, which become accents. */
function parseAccents(text) {
    const out = [];
    let inAccent = false;
    for (const raw of text.split(' ')) {
        const starts = raw.startsWith('*');
        const ends = raw.endsWith('*') && (raw.length > 1 || !starts);
        out.push({ word: raw.replace(/\*/g, ''), accent: inAccent || starts });
        if (starts) inAccent = true;
        if (ends) inAccent = false;
    }
    return out;
}

/** Text with its *asterisks* removed, for aria-labels and plain contexts. */
export const plain = (text) => text.replace(/\*/g, '');

/**
 * Plays an element in when it scrolls into view and back out when it leaves, following the scroll
 * direction both ways: scrolling down, content rises in from below and exits upwards; scrolling
 * up, it drops back in from above and exits downwards. Returns `{ ref, animate, dir }`.
 */
function useScrollReveal() {
    const ref = useRef(null);
    const inView = useInView(ref, IN_VIEW);
    const [seen, setSeen] = useState(false);
    if (inView && !seen) setSeen(true); // remember the first appearance (state set during render)
    // Until it has been seen, the element simply waits in its starting pose below the fold.
    const animate = inView ? 'shown' : seen ? 'hidden' : undefined;
    return { ref, animate, dir: exitDirection() };
}

/** Fades and slides its children in and out with scrolling, in whichever direction the page moves. */
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div', ...rest }) {
    const reduce = useReducedMotion();
    const { ref, animate, dir } = useScrollReveal();
    const MotionTag = motion[as];
    return (
        <MotionTag
            ref={ref}
            className={className}
            initial={reduce ? false : { opacity: 0, y }}
            animate={reduce ? undefined : animate}
            custom={dir}
            variants={{
                hidden: (d) => ({ opacity: 0, y: d * y, transition: { duration: 0.6, ease: EASE } }),
                shown: { opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: EASE } },
            }}
            {...rest}
        >
            {children}
        </MotionTag>
    );
}

/**
 * Picture frame that opens from a smaller inset to full size as it scrolls into view, and closes
 * again as it scrolls away. Tied to scroll position, so it is smooth in both directions.
 */
export function ClipReveal({ children, overlay, className = '' }) {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 40%'] });
    const inset = useTransform(scrollYProgress, [0, 1], [8, 0], { ease: (t) => t * t * (3 - 2 * t) });
    const clipPath = useTransform(inset, (v) => `inset(${v}% ${v}% ${v}% ${v}%)`);
    const scale = useTransform(scrollYProgress, [0, 1], [1.14, 1]);
    return (
        <motion.div ref={ref} className={`relative overflow-hidden ${className}`} style={reduce ? undefined : { clipPath }}>
            <motion.div className="size-full will-change-transform" style={reduce ? undefined : { scale }}>
                {children}
            </motion.div>
            {overlay}
        </motion.div>
    );
}

/**
 * A word with its trailing punctuation pulled in slightly. Plus Jakarta Sans spaces full stops and
 * commas generously, which shows as a gap at large bold sizes. The punctuation is never highlighted.
 */
function HeadingWord({ word, accent }) {
    const [, base, punct] = word.match(/^(.*?)([.,!?;:]*)$/u);
    return (
        <>
            <span className={accent ? 'accent' : undefined}>{base}</span>
            {punct && <span className="ml-[-0.09em]">{punct}</span>}
        </>
    );
}

/**
 * Splits a heading into words that rise out of a mask one after another.
 * `text` may contain *asterisk-wrapped* words, shown in the accent colour.
 * With `onLoad`, it plays once the boot splash lifts (for above-the-fold headings).
 */
export function SplitWords({ text, className = '', delay = 0, stagger = 0.05, as = 'h2', onLoad = false, id }) {
    const reduce = useReducedMotion();
    const splashDone = useSplashDone();
    const { ref, animate, dir } = useScrollReveal();
    const Tag = as;
    const words = parseAccents(text);

    // Headings above the fold play once the splash lifts; the rest play in and out with scrolling,
    // the words dropping in from above when the page is scrolled back up.
    const state = onLoad ? (splashDone ? 'shown' : 'init') : animate;

    return (
        <Tag ref={onLoad ? undefined : ref} id={id} className={className} aria-label={plain(text)}>
            <motion.span className="inline" initial={reduce ? false : 'init'} animate={reduce ? undefined : state} aria-hidden="true">
                {words.map(({ word, accent }, i) => (
                    <span key={i} className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
                        <motion.span
                            className="inline-block"
                            custom={dir}
                            variants={{
                                init: { y: '110%' },
                                hidden: (d) => ({ y: `${d * 110}%`, transition: { duration: 0.6, ease: EASE } }),
                                shown: { y: '0%', transition: { duration: 1, delay: delay + i * stagger, ease: EASE } },
                            }}
                        >
                            <HeadingWord word={word} accent={accent} />
                        </motion.span>
                        {i < words.length - 1 && '\u00A0'}
                    </span>
                ))}
            </motion.span>
        </Tag>
    );
}
