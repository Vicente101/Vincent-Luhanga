import { useLenis } from 'lenis/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect } from 'react';
import { config, nav, person, whatsappContact } from '../../content/site';
import { EASE, EASE_STRONG } from '../../lib/motion';
import { Link, useRouter } from '../../lib/router';
import Button from '../ui/Button';

/**
 * Full-screen menu that wipes down from the top, with large numbered links that rise in one after
 * another. Follows the theme. The links shrink on short screens so all of them fit.
 * With reduced motion the menu fades in and out instead of wiping.
 */
export default function MobileMenu({ open, onClose }) {
    const lenis = useLenis();
    const { location } = useRouter();
    const reduce = useReducedMotion();

    useEffect(() => {
        if (open) lenis?.stop();
        else lenis?.start();
        const onKey = (e) => e.key === 'Escape' && onClose();
        if (open) window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, lenis, onClose]);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    id="mobile-menu"
                    className="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-canvas pt-28 text-fg lg:hidden"
                    data-lenis-prevent
                    initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
                    animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
                    exit={
                        reduce
                            ? { opacity: 0, transition: { duration: 0.2 } }
                            : { clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.6, ease: EASE_STRONG, delay: 0.15 } }
                    }
                    transition={reduce ? { duration: 0.2 } : { duration: 0.75, ease: EASE_STRONG }}
                >
                    <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
                    <nav aria-label="Mobile" className="container-x relative flex-1">
                        <ul className="space-y-1">
                            {nav.map((item, i) => {
                                const active = location.path === item.to;
                                return (
                                    <li key={item.to} className="overflow-hidden">
                                        <motion.div
                                            initial={{ y: '105%' }}
                                            animate={{ y: 0, transition: { duration: 0.8, ease: EASE, delay: 0.25 + i * 0.05 } }}
                                            exit={{ y: '105%', transition: { duration: 0.35, ease: EASE_STRONG, delay: (nav.length - i) * 0.02 } }}
                                        >
                                            <Link
                                                to={item.to}
                                                onClick={onClose}
                                                aria-current={active ? 'page' : undefined}
                                                className={`flex items-baseline gap-4 py-1 font-display text-[clamp(2.2rem,min(11vw,calc((100svh-22rem)/6)),4rem)] leading-tight font-bold tracking-tight ${
                                                    active ? 'text-accent' : 'text-fg'
                                                }`}
                                            >
                                                <span className="text-xs font-semibold text-fg-3 tabular-nums">0{i + 1}</span>
                                                {item.label}
                                            </Link>
                                        </motion.div>
                                    </li>
                                );
                            })}
                        </ul>
                        <motion.div
                            className="mt-8"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: 0.5 } }}
                            exit={{ opacity: 0, transition: { duration: 0.2 } }}
                        >
                            <Button href={config.cvUrl} download icon="download" size="lg">
                                Download CV
                            </Button>
                        </motion.div>
                    </nav>
                    <motion.dl
                        className="container-x relative mt-10 grid gap-5 border-t border-line py-8 text-sm sm:grid-cols-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, transition: { delay: 0.6 } }}
                        exit={{ opacity: 0, transition: { duration: 0.2 } }}
                    >
                        <div>
                            <dt className="eyebrow text-fg-3">Email</dt>
                            <dd className="mt-1.5 text-base font-semibold">
                                <a href={`mailto:${person.email}`} className="inline-flex min-h-11 items-center break-all hover:text-accent">
                                    {person.email}
                                </a>
                            </dd>
                        </div>
                        <div>
                            <dt className="eyebrow text-fg-3">WhatsApp</dt>
                            <dd className="mt-1.5 text-base font-semibold">
                                <a href={whatsappContact.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center hover:text-accent">
                                    {whatsappContact.label}
                                </a>
                            </dd>
                        </div>
                    </motion.dl>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
