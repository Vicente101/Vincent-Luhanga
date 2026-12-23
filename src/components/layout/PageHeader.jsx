import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useSplashDone } from '../../hooks/useSplashDone';
import { EASE } from '../../lib/motion';
import Icon from '../ui/Icon';
import { SplitWords } from '../ui/Reveal';

/**
 * Header at the top of every inner page, on a hairline grid. `title` supports *accent* words.
 * `dark` makes it an always-dark band; `aside` sits beside the copy on large screens (below it on
 * small ones); `overlap` leaves room at the bottom for a card from the next section to rise over it;
 * `backdrop` ({ src, poster }) loops a muted video behind it all, held down by dark washes.
 * The copy drifts up as the page scrolls away.
 */
export default function PageHeader({ eyebrow, title, intro, children, aside, backdrop, dark = false, overlap = false }) {
    const splashDone = useSplashDone();
    const reduce = useReducedMotion();
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const copyY = useTransform(scrollYProgress, [0, 1], [0, -80]);
    const mediaY = useTransform(scrollYProgress, [0, 1], [0, 140]);

    const fade = (delay) => ({
        initial: reduce ? false : { opacity: 0, y: 16 },
        animate: splashDone ? { opacity: 1, y: 0 } : undefined,
        transition: { duration: 0.9, delay, ease: EASE },
    });

    const copy = (
        <motion.div className="min-w-0 will-change-transform" style={reduce ? undefined : { y: copyY }}>
            <motion.p className="eyebrow text-accent" {...fade(0.3)}>
                {eyebrow}
            </motion.p>
            <SplitWords as="h1" onLoad delay={0.35} text={title} className="mt-6 max-w-5xl text-[clamp(2.5rem,6vw,5.2rem)] leading-[1] font-bold" />
            {intro && (
                <motion.p className="mt-8 max-w-2xl text-lg leading-relaxed text-fg-2" {...fade(0.65)}>
                    {intro}
                </motion.p>
            )}
            {children && <motion.div {...fade(0.8)}>{children}</motion.div>}
        </motion.div>
    );

    return (
        <section
            ref={ref}
            data-nav-theme={dark ? 'dark' : undefined}
            className={`relative isolate overflow-hidden pt-36 sm:pt-44 ${dark ? 'theme-dark bg-ink-950' : 'bg-canvas'} ${
                overlap ? 'pb-44 sm:pb-56' : 'pb-20 sm:pb-24'
            }`}
        >
            {backdrop && <BackdropVideo {...backdrop} y={reduce ? undefined : mediaY} />}
            <div className="grid-lines absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
            <div className={`container-x ${aside ? 'grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10' : ''}`}>
                {copy}
                {aside && (
                    <motion.div
                        className="mx-auto w-full max-w-[34rem] min-w-0"
                        initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                        animate={splashDone ? { opacity: 1, scale: 1 } : undefined}
                        transition={{ duration: 1.2, delay: 0.5, ease: EASE }}
                    >
                        {aside}
                    </motion.div>
                )}
            </div>
        </section>
    );
}

/**
 * A muted loop behind the header. It settles in from a slight zoom, sinks a little as the page
 * scrolls, plays only while on screen and rests on its first frame with reduced motion. The corner
 * button pauses or resumes it, since moving content that runs longer than five seconds needs a way
 * to stop it, and a pause chosen by the visitor holds when the header scrolls back into view.
 */
function BackdropVideo({ src, poster, y }) {
    const reduce = useReducedMotion();
    const video = useRef(null);
    const [playing, setPlaying] = useState(false);
    const pausedByVisitor = useRef(false);

    const play = () => video.current?.play().catch(() => setPlaying(false));

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) video.current?.pause();
                else if (!reduce && !pausedByVisitor.current) play();
            },
            { threshold: 0.1 },
        );
        observer.observe(video.current);
        return () => observer.disconnect();
    }, [reduce]);

    const toggle = () => {
        if (video.current.paused) {
            pausedByVisitor.current = false;
            play();
        } else {
            pausedByVisitor.current = true;
            video.current.pause();
        }
    };

    return (
        <>
            <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
                <motion.div className="absolute -inset-y-24 inset-x-0" style={{ y }}>
                    <motion.video
                        ref={video}
                        className="size-full object-cover"
                        src={src}
                        poster={poster}
                        muted
                        loop
                        playsInline
                        preload="auto"
                        disablePictureInPicture
                        initial={reduce ? false : { opacity: 0, scale: 1.14 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ opacity: { duration: 1.4, ease: EASE }, scale: { duration: 2.8, ease: EASE } }}
                        onPlay={() => setPlaying(true)}
                        onPause={() => setPlaying(false)}
                    />
                </motion.div>
                {/* Washes: an overall dim, darker behind the copy on the left, and a deep base the next section rises from */}
                <div className="absolute inset-0 bg-ink-950/30" />
                <div className="absolute inset-0 bg-linear-to-r from-ink-950/90 via-ink-950/55 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-ink-950 via-ink-950/45 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-ink-950/75 to-transparent" />
                <div className="film-grain absolute inset-0" />
            </div>
            <button
                type="button"
                onClick={toggle}
                aria-label={`${playing ? 'Pause' : 'Play'} background video`}
                className="absolute top-24 right-4 z-10 grid size-11 place-items-center bg-ink-950/60 text-white ring-1 ring-white/20 backdrop-blur-sm transition-colors duration-300 ease-in-out ring-inset hover:bg-ink-950/90 sm:top-28 sm:right-6 lg:right-8"
            >
                <Icon name={playing ? 'Pause' : 'Play'} size={18} />
            </button>
        </>
    );
}
