import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { config, contactIntro, hero, profileLinks } from '../content/site';
import { useSplashDone } from '../hooks/useSplashDone';
import { EASE, EASE_STRONG } from '../lib/motion';
import { GitHubIcon, LinkedInIcon } from '../components/ui/BrandIcons';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import { plain, SplitWords } from '../components/ui/Reveal';

// Where his face sits in cover.jpg, so every crop of the portrait keeps it in frame.
const FACE = '58% 28%';
// How the photo follows the pointer: unhurried, settling without a bounce.
const FOLLOW = { stiffness: 60, damping: 20, mass: 0.7 };

/*
  Always-dark opening screen with the portrait as its backdrop, fading into the page behind the copy.
  Ideas taken from open-source component libraries and rebuilt here:
  - Curtain reveal and Ken Burns settle: the photo is wiped in from the right as the splash lifts
    while it eases out of a slow zoom (Osmo "image reveal", Motion's clip-path examples).
  - Spotlight: a soft light follows the pointer and brings the photo up to full brightness under
    it (Aceternity UI "Spotlight", React Bits "Spotlight Card").
  - Depth: the photo drifts a few pixels against the pointer, and scrolls slower than the page while
    it darkens (Motion "parallax" with useScroll).
  - Film grain over everything (React Bits "Noise"), drawn once, not animated.
  The headline rises word by word; scrolling away lifts and fades the copy, scrolling back reverses
  it. With reduced motion the photo is simply there, and nothing follows the pointer.
*/
export default function Hero() {
    const splashDone = useSplashDone();
    const reduce = useReducedMotion();
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const copyY = useTransform(scrollYProgress, [0, 1], [0, -120]);
    const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

    const fadeUp = (delay) => ({
        initial: reduce ? false : { opacity: 0, y: 24 },
        animate: splashDone ? { opacity: 1, y: 0 } : undefined,
        transition: { duration: 1, delay, ease: EASE },
    });

    const availability = plain(contactIntro.title).replace(/\.$/, '');

    return (
        <section ref={ref} data-nav-theme="dark" className="theme-dark relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink-950">
            <HeroBackdrop hero={ref} splashDone={splashDone} reduce={reduce} progress={scrollYProgress} />

            <motion.div
                style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
                className="container-x pt-[38svh] pb-10 will-change-[transform,opacity] sm:pt-[44svh] sm:pb-14 lg:pt-40"
            >
                <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] lg:gap-16">
                    <div className="min-w-0">
                        <motion.p {...fadeUp(0.3)} className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-white/85">
                            <span>{hero.label[0]}</span>
                            <span className="h-px w-6 bg-brand-400" aria-hidden="true" />
                            <span className="text-brand-300">{hero.label[1]}</span>
                        </motion.p>

                        <SplitWords
                            as="h1"
                            onLoad
                            delay={0.35}
                            text={hero.title}
                            className="mt-6 max-w-3xl text-[clamp(2.35rem,4.4vw,4rem)] leading-[1.03] font-extrabold tracking-[-0.045em] text-white"
                        />

                        <motion.p {...fadeUp(0.7)} className="mt-8 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                            {hero.summary}
                        </motion.p>

                        <motion.div {...fadeUp(0.85)} className="mt-10 flex flex-wrap gap-3">
                            <Button to="/projects" size="lg">
                                View Projects
                            </Button>
                            <Button href={config.cvUrl} download variant="secondary" size="lg" icon="download">
                                Download CV
                            </Button>
                            <Button to="/contact" variant="ghost" size="lg">
                                Contact Me
                            </Button>
                        </motion.div>

                        <motion.ul {...fadeUp(0.95)} className="mt-5 flex flex-wrap gap-x-6" aria-label="Professional profiles">
                            <ProfileLink href={profileLinks.github} icon={<GitHubIcon size={17} />}>
                                GitHub
                            </ProfileLink>
                            <ProfileLink href={profileLinks.linkedin} icon={<LinkedInIcon size={17} />}>
                                LinkedIn
                            </ProfileLink>
                        </motion.ul>
                    </div>

                    <motion.p {...fadeUp(1.1)} className="hidden justify-end lg:flex">
                        <span className="bg-ink-950/80 px-3.5 py-2 text-xs font-semibold text-white ring-1 ring-white/15 backdrop-blur-sm">
                            {availability}
                        </span>
                    </motion.p>
                </div>

                <motion.dl {...fadeUp(1.05)} className="mt-14 grid gap-6 border-t border-white/15 pt-8 sm:mt-16 sm:grid-cols-3 sm:gap-8">
                    {hero.proof.map((item) => (
                        <div key={item.label} className="min-w-0">
                            <dt className="eyebrow text-white/60">{item.label}</dt>
                            <dd className="mt-2 font-display text-lg leading-snug font-bold text-white sm:text-xl">{item.value}</dd>
                        </div>
                    ))}
                </motion.dl>
            </motion.div>
        </section>
    );
}

/**
 * The portrait behind the hero: across the top on small screens, down the right on large ones,
 * always fading into the dark page where the copy sits. Decorative, since the page already names him.
 */
function HeroBackdrop({ hero, splashDone, reduce, progress }) {
    const photo = useRef(null);
    const [follow, setFollow] = useState(false);
    const [lit, setLit] = useState(false);

    // Only a mouse or trackpad drives the spotlight and drift, and only without reduced motion.
    useEffect(() => {
        setFollow(!reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
    }, [reduce]);

    // Pointer across the hero (0 to 1), and over the photo itself in its own pixels.
    const across = useMotionValue(0.5);
    const down = useMotionValue(0.5);
    const lightX = useMotionValue(0);
    const lightY = useMotionValue(0);
    const easedAcross = useSpring(across, FOLLOW);
    const easedDown = useSpring(down, FOLLOW);
    const easedLightX = useSpring(lightX, FOLLOW);
    const easedLightY = useSpring(lightY, FOLLOW);
    const driftX = useTransform(easedAcross, [0, 1], [18, -18]);
    const driftY = useTransform(easedDown, [0, 1], [12, -12]);
    const spot = useMotionTemplate`radial-gradient(circle 300px at ${easedLightX}px ${easedLightY}px, #000 0%, rgb(0 0 0 / 0.55) 45%, transparent 100%)`;

    // Scrolling away: the photo moves slower than the page, grows a little and darkens.
    const scrollY = useTransform(progress, [0, 1], [0, 160]);
    const y = useTransform(() => driftY.get() + scrollY.get());
    const scale = useTransform(progress, [0, 1], [1, 1.08]);
    const shade = useTransform(progress, [0, 0.7], [0, 0.7]);

    useEffect(() => {
        if (!follow) return undefined;
        const section = hero.current;
        let last = null;
        const place = () => {
            if (!last) return;
            const s = section.getBoundingClientRect();
            const p = photo.current.getBoundingClientRect();
            const toLocal = photo.current.offsetWidth / p.width;
            across.set((last.x - s.left) / s.width);
            down.set((last.y - s.top) / s.height);
            lightX.set((last.x - p.left) * toLocal);
            lightY.set((last.y - p.top) * toLocal);
        };
        const move = (event) => {
            last = { x: event.clientX, y: event.clientY };
            place();
            setLit(true);
        };
        const leave = () => setLit(false);
        section.addEventListener('pointermove', move);
        section.addEventListener('pointerleave', leave);
        const stop = progress.on('change', place);
        return () => {
            section.removeEventListener('pointermove', move);
            section.removeEventListener('pointerleave', leave);
            stop();
        };
    }, [follow, hero, progress, across, down, lightX, lightY]);

    const imgProps = { src: config.assets.cover, alt: '', decoding: 'async', style: { objectPosition: FACE } };

    return (
        <div className="absolute inset-0 -z-10" aria-hidden="true">
            <div className="grid-lines absolute inset-0 opacity-60 [mask-image:linear-gradient(to_top,#000_25%,transparent_70%)] lg:[mask-image:linear-gradient(to_right,#000_20%,transparent_62%)]" />

            <motion.div
                initial={reduce ? false : { clipPath: 'inset(0% 0% 0% 100%)' }}
                animate={splashDone ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
                transition={{ duration: 1.6, delay: 0.1, ease: EASE_STRONG }}
                className="absolute inset-x-0 top-0 h-[64svh] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_50%,transparent)] sm:h-[72svh] lg:inset-y-0 lg:right-0 lg:left-auto lg:h-auto lg:w-[62%] lg:[mask-image:linear-gradient(to_right,transparent,#000_46%)]"
            >
                <motion.div style={reduce ? undefined : { x: driftX, y, scale }} className="absolute -inset-6">
                    <motion.div
                        initial={reduce ? false : { scale: 1.28 }}
                        animate={splashDone ? { scale: 1 } : undefined}
                        transition={{ duration: 2.6, delay: 0.1, ease: EASE }}
                        className="size-full"
                    >
                        <img ref={photo} {...imgProps} fetchPriority="high" className="size-full object-cover brightness-[0.62] contrast-[1.05] saturate-[0.92]" />
                        {follow && (
                            <motion.img
                                {...imgProps}
                                animate={{ opacity: lit ? 1 : 0 }}
                                transition={{ duration: 0.6, ease: EASE }}
                                style={{ ...imgProps.style, maskImage: spot, WebkitMaskImage: spot }}
                                className="absolute inset-0 size-full object-cover brightness-[1.02] saturate-[1.04]"
                            />
                        )}
                    </motion.div>
                </motion.div>

                {/* One pass of light across the photo once it is in place */}
                {!reduce && (
                    <motion.span
                        initial={{ x: '-140%', opacity: 0 }}
                        animate={splashDone ? { x: '420%', opacity: [0, 1, 1, 0] } : undefined}
                        transition={{ duration: 1.6, delay: 1.5, ease: EASE }}
                        style={{ skewX: -12 }}
                        className="absolute inset-y-0 left-0 w-1/4 bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.14),transparent)]"
                    />
                )}

                {/* The frame's mask fades its edge into the page; these shade it under the navigation and behind the copy */}
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(3_8_11/0.55),transparent_22%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(3_8_11/0.85)_10%,rgb(3_8_11/0.6)_35%,transparent_70%)] lg:bg-[linear-gradient(to_top,var(--color-ink-950)_2%,rgb(3_8_11/0.7)_22%,transparent_50%)]" />
                <div className="absolute inset-0 hidden bg-[linear-gradient(to_right,rgb(3_8_11/0.75)_20%,rgb(3_8_11/0.25)_58%,transparent_78%)] lg:block" />
                <motion.div style={reduce ? undefined : { opacity: shade }} className="absolute inset-0 bg-ink-950 opacity-0" />
            </motion.div>

            <div className="film-grain absolute inset-0" />
        </div>
    );
}

function ProfileLink({ href, icon, children }) {
    return (
        <li>
            <a href={href} target="_blank" rel="noreferrer" className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white/80 transition-colors duration-300 ease-in-out hover:text-white">
                {icon}
                {children}
                <Icon name="ArrowRight" size={14} className="-rotate-45 transition-transform duration-500 ease-in-out group-hover:rotate-0" />
            </a>
        </li>
    );
}
