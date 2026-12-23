import { useLenis } from 'lenis/react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { config, contactIntro, contactPhones, nav, person, profileLinks, whatsappContact } from '../../content/site';
import { Link } from '../../lib/router';
import { Wordmark } from '../brand/Monogram';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import { SplitWords } from '../ui/Reveal';
import RollText from '../ui/RollText';

/**
 * Always dark, in both themes: a strong, consistent close to every page. `cta` shows the closing
 * call to action (left out on the Contact page, which already is one).
 */
export default function Footer({ cta = true }) {
    const ref = useRef(null);
    const lenis = useLenis();
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
    const nameY = useTransform(scrollYProgress, [0, 1], ['40%', '0%']);

    const toTop = () => {
        if (lenis) lenis.scrollTo(0, { duration: 1.4 });
        else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    };

    return (
        <footer ref={ref} data-nav-theme="dark" className="theme-dark relative overflow-hidden bg-ink-950">
            <div className="grid-lines pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

            {cta && (
                <div className="container-x relative border-b border-line py-24 sm:py-32">
                    <p className="eyebrow text-accent">{contactIntro.label}</p>
                    <SplitWords text={contactIntro.title} className="mt-6 max-w-5xl text-[2.6rem] leading-[1] font-bold sm:text-7xl lg:text-[5.5rem]" />
                    <p className="mt-8 max-w-2xl text-lg leading-relaxed text-fg-2">{contactIntro.body}</p>
                    <div className="mt-10 flex flex-wrap items-center gap-3">
                        <Button to="/contact" size="lg">
                            Contact Me
                        </Button>
                        <Button href={config.cvUrl} download variant="secondary" size="lg" icon="download">
                            Download CV
                        </Button>
                    </div>
                </div>
            )}

            <div className="container-x relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
                <div className="sm:col-span-2 lg:col-span-5">
                    <Link to="/" aria-label="Vincent Luhanga, home" className="inline-flex text-fg outline-offset-8">
                        <Wordmark />
                    </Link>
                    <p className="mt-6 max-w-xs leading-relaxed text-fg-3">{person.tagline}</p>
                    <ul className="mt-6 flex gap-2">
                        <li>
                            <a href={profileLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-11 place-items-center text-fg-3 transition-colors hover:text-accent">
                                <GitHubIcon size={20} />
                            </a>
                        </li>
                        <li>
                            <a href={profileLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-11 place-items-center text-fg-3 transition-colors hover:text-accent">
                                <LinkedInIcon size={20} />
                            </a>
                        </li>
                        <li>
                            <a href={whatsappContact.href} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid size-11 place-items-center text-fg-3 transition-colors hover:text-accent">
                                <Icon name="WhatsApp" size={22} />
                            </a>
                        </li>
                    </ul>
                </div>

                <FooterCol title="Explore" className="lg:col-span-2">
                    {nav.map((n) => (
                        <li key={n.to}>
                            <Link to={n.to} className="group inline-flex min-h-11 items-center text-fg-2 transition-colors hover:text-fg">
                                <RollText>{n.label}</RollText>
                            </Link>
                        </li>
                    ))}
                </FooterCol>

                <FooterCol title="Contact & Professional Links" className="lg:col-span-5">
                    <FooterContact href={`mailto:${person.email}`} icon={<Icon name="Sms" size={18} />}>
                        {person.email}
                    </FooterContact>
                    <FooterContact href={whatsappContact.href} external icon={<Icon name="WhatsApp" size={18} />}>
                        WhatsApp {whatsappContact.label}
                    </FooterContact>
                    {contactPhones.map((phone) => (
                        <FooterContact key={phone.href} href={phone.href} icon={<Icon name="Call" size={18} />}>
                            {phone.label}
                        </FooterContact>
                    ))}
                    <FooterContact href={profileLinks.github} external icon={<GitHubIcon size={17} />}>
                        {profileLinks.githubLabel}
                    </FooterContact>
                    <FooterContact href={profileLinks.linkedin} external icon={<LinkedInIcon size={17} />}>
                        {profileLinks.linkedinLabel}
                    </FooterContact>
                    <FooterContact href={config.cvUrl} download icon={<Icon name="DocumentDownload" size={18} />}>
                        Download CV
                    </FooterContact>
                </FooterCol>
            </div>

            {/* Oversized name that rises into place as the page ends */}
            <div className="container-x relative overflow-hidden" aria-hidden="true">
                <motion.div className="will-change-transform" style={reduce ? undefined : { y: nameY }}>
                    <svg viewBox="0 0 1000 118" className="block w-full fill-white/6">
                        <text x="0" y="104" textLength="1000" lengthAdjust="spacingAndGlyphs" className="font-display text-[132px] font-extrabold tracking-tight uppercase">
                            Vincent Luhanga
                        </text>
                    </svg>
                </motion.div>
            </div>

            <div className="container-x relative flex flex-col gap-3 border-t border-line py-6 text-xs text-fg-3 sm:flex-row sm:items-center sm:justify-between">
                <p>
                    © {new Date().getFullYear()} {person.name}. All rights reserved.
                </p>
                <button type="button" onClick={toTop} className="group inline-flex min-h-11 items-center gap-2 self-start font-semibold transition-colors duration-300 ease-in-out hover:text-fg sm:self-auto">
                    Back to top
                    <Icon name="ArrowRight" size={14} className="-rotate-90 transition-transform duration-500 ease-in-out group-hover:-translate-y-0.5" />
                </button>
            </div>
        </footer>
    );
}

function FooterCol({ title, children, className = '' }) {
    return (
        <div className={className}>
            <h2 className="eyebrow text-fg-3">{title}</h2>
            <ul className="mt-4 text-[0.95rem]">{children}</ul>
        </div>
    );
}

function FooterContact({ href, external, download, icon, children }) {
    return (
        <li>
            <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                {...(download ? { download: true } : {})}
                className="group inline-flex min-h-11 items-center gap-3 break-all text-fg-2 transition-colors hover:text-fg"
            >
                <span className="shrink-0 text-fg-3 transition-colors group-hover:text-accent">{icon}</span>
                <span>{children}</span>
            </a>
        </li>
    );
}
