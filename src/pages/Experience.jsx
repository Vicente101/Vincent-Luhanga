import { educationIntro, educationItems, experienceIntro, person, timeline } from '../content/site';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/layout/PageHeader';
import BrandStage from '../components/ui/BrandStage';
import { TimelineRail } from '../components/ui/Layouts';
import { ClipReveal, Reveal } from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';

export default function ExperiencePage() {
    usePageMeta({ title: `Experience | ${person.name}`, description: experienceIntro.body });

    return (
        <>
            <PageHeader eyebrow={experienceIntro.label} title={experienceIntro.title} intro={experienceIntro.body} />

            <section className="bg-canvas pt-8 pb-12 sm:pt-12">
                <div className="container-x">
                    <TimelineRail items={timeline} getKey={(t) => t.title} render={(item) => <Entry item={item} level="h2" />} />
                </div>
            </section>

            <section className="bg-canvas-alt py-28 sm:py-36">
                <div className="container-x">
                    <SectionHeading label={educationIntro.label} title={educationIntro.title} />
                    <TimelineRail className="mt-16 sm:mt-20" items={educationItems} getKey={(t) => t.title} render={(item) => <Entry item={item} level="h3" last />} />
                </div>
            </section>
        </>
    );
}

/**
 * One role or qualification: dates, title and summary stay in view on the left while the
 * organisation's logo and the responsibilities scroll past on the right.
 */
function Entry({ item, level: Heading, last = false }) {
    return (
        <article className={`grid gap-10 lg:grid-cols-12 lg:gap-14 ${last ? '' : 'pb-20 sm:pb-28'}`}>
            <div className="lg:col-span-5">
                <Reveal className="lg:sticky lg:top-28">
                    <p className="eyebrow pt-2 text-accent">{item.time}</p>
                    <Heading className="mt-4 text-3xl leading-[1.08] font-bold tracking-tight sm:text-4xl">{item.title}</Heading>
                    <p className="mt-5 text-lg leading-relaxed text-fg-2">{item.copy}</p>
                </Reveal>
            </div>
            <div className="min-w-0 lg:col-span-7">
                <OrgLogo org={item.org} />
                {item.duties && (
                    <ul className="mt-10 border-t border-line" aria-label="Responsibilities">
                        {item.duties.map((duty, j) => (
                            <Reveal as="li" key={duty} className="flex gap-5 border-b border-line py-5">
                                <span className="eyebrow shrink-0 pt-1.5 text-accent tabular-nums">0{j + 1}</span>
                                <span className="text-lg leading-relaxed text-fg-2">{duty}</span>
                            </Reveal>
                        ))}
                    </ul>
                )}
            </div>
        </article>
    );
}

/** The organisation's own logo, lit in its brand colours straight on the page. */
function OrgLogo({ org }) {
    return (
        <ClipReveal className="aspect-[900/560]">
            <BrandStage brand={org.brand} alt={`${org.name} logo`} className="size-full" />
        </ClipReveal>
    );
}
