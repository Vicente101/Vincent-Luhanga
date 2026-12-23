import { Reveal, SplitWords } from './Reveal';

/**
 * Numbered section label ("01 — How I Work") above a large bold heading.
 * `title` supports *accent* words, see SplitWords. Colours follow the theme.
 */
export default function SectionHeading({ index, label, title, intro, id, className = '' }) {
    return (
        <div className={`max-w-4xl ${className}`}>
            <Reveal>
                <p className="eyebrow flex items-center gap-3 text-accent">
                    {index && <span className="tabular-nums">{index}</span>}
                    {index && <span aria-hidden="true" className="h-px w-8 bg-current opacity-50" />}
                    <span>{label}</span>
                </p>
            </Reveal>
            <SplitWords id={id} text={title} className="mt-5 text-[2.15rem] leading-[1.05] font-bold sm:text-5xl lg:text-[3.4rem]" />
            {intro && (
                <Reveal delay={0.15}>
                    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-2">{intro}</p>
                </Reveal>
            )}
        </div>
    );
}
