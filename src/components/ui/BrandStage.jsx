import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { EASE } from '../../lib/motion';

/**
 * A logo lit up on the page itself: no box of its own. Soft glows in the brand's colours drift
 * behind it over a faint grid, two orbit rings turn around it and a band of light crosses it now
 * and then. Every layer fades out before the edges, so the page's own background, day or night,
 * runs straight through. When it scrolls into view the rings open out and the logo comes into focus.
 *
 * `brand`: { logo, logoDark?, width, accents, shadow? }
 *   logo      image URL
 *   logoDark  optional version for the night theme, for logos drawn in a dark colour
 *   width     the logo's width as a share of the frame, such as '40%'
 *   accents   one or two brand colours for the glows and the orbiting dots
 *   shadow    lift the logo off the page, for logos that sit on their own badge
 *   partner   optional { name, label, logo, logoDark?, width }: a second mark set under the main
 *             one, introduced by `label` between two hairlines, arriving just after it
 *
 * The looping layers only run while the logo is on screen, and not at all with reduced motion.
 * Styles: .brand-stage in index.css.
 */
export default function BrandStage({ brand, alt = '', className = '' }) {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const [onScreen, setOnScreen] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    const [a, b = a] = brand.accents;
    const show = (delay, from) => ({
        hidden: from,
        shown: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.1, ease: EASE, delay } },
    });
    const logo = reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 16, filter: 'blur(10px)' };
    const draw = (delay) => ({
        hidden: reduce ? { opacity: 0 } : { opacity: 0, scaleX: 0 },
        shown: { opacity: 1, scaleX: 1, transition: { duration: 1, ease: EASE, delay } },
    });
    const logoClass = `h-auto object-contain ${brand.shadow ? 'brand-stage-lift' : ''}`;
    const { partner } = brand;

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.4 }}
            data-running={onScreen || undefined}
            style={{ '--stage-a': a, '--stage-b': b }}
            className={`brand-stage ${className}`}
        >
            <span className="brand-stage-fade" aria-hidden="true">
                <motion.span variants={show(0, { opacity: 0 })} className="brand-stage-glow">
                    <span />
                    <span />
                </motion.span>
                <span className="brand-stage-grid" />
                <motion.span variants={show(0.1, { opacity: 0, scale: 0.8 })} className="brand-stage-orbit">
                    <span />
                </motion.span>
                <motion.span variants={show(0.2, { opacity: 0, scale: 0.8 })} className="brand-stage-orbit brand-stage-orbit-outer">
                    <span />
                </motion.span>
                <span className="brand-stage-spot" />
            </span>
            {partner ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-[3.4cqw]">
                    <motion.div variants={show(0.3, logo)} className="flex w-full justify-center">
                        <Mark src={brand.logo} srcDark={brand.logoDark} alt={alt} width={brand.width} className={logoClass} />
                    </motion.div>
                    <div className="flex w-full flex-col items-center gap-[2.6cqw]">
                        <div className="flex w-[52%] items-center gap-[1.8cqw]">
                            <motion.span variants={draw(0.75)} className="brand-stage-rule origin-right" aria-hidden="true" />
                            <motion.span variants={show(0.7, reduce ? { opacity: 0 } : { opacity: 0, y: 6 })} className="brand-stage-label">
                                {partner.label}
                            </motion.span>
                            <motion.span variants={draw(0.75)} className="brand-stage-rule brand-stage-rule-after origin-left" aria-hidden="true" />
                        </div>
                        <motion.div variants={show(0.95, logo)} className="flex w-full justify-center">
                            <Mark src={partner.logo} srcDark={partner.logoDark} alt={`${partner.name} logo`} width={partner.width} className="h-auto object-contain" />
                        </motion.div>
                    </div>
                </div>
            ) : (
                <motion.div variants={show(0.3, logo)} className="absolute inset-0 grid place-items-center">
                    <Mark src={brand.logo} srcDark={brand.logoDark} alt={alt} width={brand.width} className={`max-h-[64%] ${logoClass}`} />
                </motion.div>
            )}
            <span className="brand-stage-fade" aria-hidden="true">
                <span className="brand-stage-sweep" />
            </span>
        </motion.div>
    );
}

/** A logo, swapped for its night version in the night theme when it has one. */
function Mark({ src, srcDark, alt, width, className }) {
    return (
        <>
            <img src={src} alt={alt} style={{ width }} className={`${className} ${srcDark ? 'dark:hidden' : ''}`} loading="lazy" decoding="async" />
            {srcDark && <img src={srcDark} alt={alt} style={{ width }} className={`${className} hidden dark:block`} loading="lazy" decoding="async" />}
        </>
    );
}
