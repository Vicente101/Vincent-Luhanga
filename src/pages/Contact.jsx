import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { config, contactIntro, contactPhones, person, profileLinks, whatsappContact } from '../content/site';
import { usePageMeta } from '../hooks/usePageMeta';
import { EASE } from '../lib/motion';
import PageHeader from '../components/layout/PageHeader';
import Button from '../components/ui/Button';
import { HoverGrid } from '../components/ui/Cards';
import Icon from '../components/ui/Icon';
import { Reveal } from '../components/ui/Reveal';

export default function ContactPage() {
    usePageMeta({ title: `Contact | ${person.name}`, description: contactIntro.body });

    return (
        <>
            <PageHeader dark overlap backdrop={contactIntro.backdrop} eyebrow={contactIntro.label} title={contactIntro.title} intro={contactIntro.body} />

            <section className="bg-canvas pb-28 sm:pb-36">
                <div className="container-x">
                    {/* The form rises over the bottom of the header */}
                    <Reveal className="relative z-10 mx-auto -mt-32 max-w-5xl sm:-mt-40">
                        <ContactForm />
                    </Reveal>

                    <Reveal className="mx-auto mt-16 max-w-5xl sm:mt-20">
                        <h2 className="eyebrow text-center text-fg-3">Direct Lines</h2>
                        <ContactMethods />
                    </Reveal>
                </div>
            </section>
        </>
    );
}

/**
 * Opens the visitor's email app with the message ready to send (the site has no mail backend).
 * The note under the button gives the address for anyone without an email app set up.
 */
function ContactForm() {
    const [status, setStatus] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const name = String(formData.get('name') || '').trim();
        const email = String(formData.get('email') || '').trim();
        const message = String(formData.get('message') || '').trim();
        const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'website visitor'}`);
        const body = encodeURIComponent([`Name: ${name}`, `Email: ${email}`, '', message].join('\n'));

        setStatus('Opening your email app with the message ready to send.');
        window.location.href = `mailto:${person.email}?subject=${subject}&body=${body}`;
    };

    return (
        <div className="relative bg-surface p-7 shadow-lift ring-1 ring-line sm:p-10">
            <form onSubmit={handleSubmit}>
                <h2 className="text-3xl font-bold">Send a message</h2>
                <div className="mt-10 grid gap-x-5 gap-y-7 sm:grid-cols-2">
                    <Field label="Name" name="name" autoComplete="name" required />
                    <Field label="Email" name="email" type="email" autoComplete="email" required />
                    <Field label="Message" name="message" textarea required className="sm:col-span-2" />
                </div>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                    <Button type="submit" size="lg">
                        Send message
                    </Button>
                    <p className="text-sm leading-relaxed text-fg-3">
                        The form opens your email app. You can also email{' '}
                        <a href={`mailto:${person.email}`} className="font-semibold break-all text-accent hover:underline">
                            {person.email}
                        </a>{' '}
                        directly.
                    </p>
                </div>
                <p role="status" aria-live="polite" className={status ? 'mt-5 bg-accent-2/10 px-4 py-3 text-sm font-medium text-fg ring-1 ring-accent-2/30' : 'sr-only'}>
                    {status}
                </p>
            </form>
        </div>
    );
}

/*
  Outlined fields with square corners. Each label sits on the field's top border line, on the
  form's own background so it breaks the line; it takes the accent colour while the field has focus.
*/
function Field({ label, name, textarea, required, className = '', ...props }) {
    const id = `f-${name}`;
    const Tag = textarea ? 'textarea' : 'input';
    return (
        <div className={`relative ${className}`}>
            <Tag
                id={id}
                name={name}
                required={required}
                rows={textarea ? 6 : undefined}
                className={`peer block w-full rounded-none border border-line-strong bg-transparent px-4 text-fg outline-none transition-colors duration-300 ease-in-out hover:border-fg-3 focus:border-accent-2 ${
                    textarea ? 'resize-y pt-4 pb-3' : 'h-12'
                }`}
                {...props}
            />
            <label
                htmlFor={id}
                className="pointer-events-none absolute -top-2.5 left-3 bg-surface px-1.5 text-xs leading-5 font-semibold text-fg-2 transition-colors duration-300 ease-in-out peer-focus:text-accent"
            >
                {label}
                {required && <span className="text-accent"> *</span>}
            </label>
        </div>
    );
}

const METHODS = [
    { label: 'Email', links: [{ label: person.email, href: `mailto:${person.email}` }], copy: person.email },
    { label: 'WhatsApp', links: [{ label: whatsappContact.label, href: whatsappContact.href, external: true }] },
    { label: 'Call', links: contactPhones.map((p) => ({ label: p.label, href: p.href })) },
    { label: 'GitHub', links: [{ label: profileLinks.githubLabel, href: profileLinks.github, external: true }] },
    { label: 'LinkedIn', links: [{ label: profileLinks.linkedinLabel, href: profileLinks.linkedin, external: true }] },
    { label: 'CV', links: [{ label: 'Download CV', href: config.cvUrl, download: true }] },
];

/** Ways to reach me, in cards sharing a gliding highlight (Aceternity UI "Card Hover Effect"). */
function ContactMethods() {
    return (
        <HoverGrid
            items={METHODS}
            getKey={(m) => m.label}
            className="-m-1.5 mt-6 sm:grid-cols-2 lg:grid-cols-3"
            cardClassName="bg-surface ring-line"
            highlightClassName="bg-accent-2/15"
            render={(m) => {
                const single = m.links.length === 1;
                return (
                    <div className="group relative flex h-full flex-col justify-between gap-8 p-6">
                        <span className="flex items-center justify-between gap-4">
                            <span className="eyebrow text-fg-3">{m.label}</span>
                            {/* Same 24px slot for the copy button and the arrow, so every label row lines up */}
                            <span className="grid size-6 shrink-0 place-items-center">
                                {m.copy ? (
                                    <CopyButton value={m.copy} />
                                ) : (
                                    <Icon
                                        name={m.links[0].download ? 'DocumentDownload' : 'ArrowRight'}
                                        size={16}
                                        className={`text-fg-3 transition-[rotate,color] duration-500 ease-in-out group-hover:text-accent ${m.links[0].download ? '' : '-rotate-45 group-hover:rotate-0'}`}
                                    />
                                )}
                            </span>
                        </span>
                        <span className="flex flex-col items-start gap-1">
                            {m.links.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                                    {...(link.download ? { download: true } : {})}
                                    // A card with one link is clickable all over; the copy button sits above that.
                                    className={`inline-flex min-h-8 items-center font-semibold break-all text-fg transition-colors hover:text-accent ${single ? 'after:absolute after:inset-0' : ''}`}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </span>
                    </div>
                );
            }}
        />
    );
}

/** Copies the address to the clipboard, for visitors without an email app set up. */
function CopyButton({ value }) {
    const [copied, setCopied] = useState(false);
    const timer = useRef(0);
    useEffect(() => () => clearTimeout(timer.current), []);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            clearTimeout(timer.current);
            timer.current = setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard access can be refused; the address is still shown and linked.
        }
    };

    return (
        <button
            type="button"
            onClick={copy}
            className="relative z-10 -m-2.5 grid size-11 shrink-0 place-items-center text-fg-3 transition-colors hover:text-accent"
            aria-label={copied ? 'Email address copied' : 'Copy email address'}
            title={copied ? 'Copied' : 'Copy email address'}
        >
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                    key={copied ? 'done' : 'copy'}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className={`grid place-items-center ${copied ? 'text-accent' : ''}`}
                >
                    <Icon name={copied ? 'TickCircle' : 'Copy'} size={18} />
                </motion.span>
            </AnimatePresence>
            <span className="sr-only" role="status">
                {copied ? 'Copied' : ''}
            </span>
        </button>
    );
}
