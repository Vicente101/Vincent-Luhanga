import { howIWork, person, projects, projectsIntro } from '../content/site';
import { usePageMeta } from '../hooks/usePageMeta';
import { Link } from '../lib/router';
import Hero from '../sections/Hero';
import TechMarquee from '../components/tech/TechMarquee';
import Icon from '../components/ui/Icon';
import { DirectionGrid, ProcessRail } from '../components/ui/Layouts';
import ProjectMedia from '../components/ui/ProjectMedia';
import { Reveal } from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';

const HOME_DESCRIPTION =
    'Vincent Luhanga is a full-stack Software Engineer who builds and ships reliable software end to end across web and application development, backend, data, AI-assisted development and testing.';

export default function Home() {
    usePageMeta({ title: `${person.name} | ${person.role}`, description: HOME_DESCRIPTION });

    return (
        <>
            <Hero />
            <TechMarquee />
            <HowIWork />
            <SelectedWork />
        </>
    );
}

/** The four-stage lifecycle, as numbered steps joined by a line that draws as you scroll. */
function HowIWork() {
    return (
        <section className="relative bg-canvas py-28 sm:py-36">
            <div className="container-x">
                <SectionHeading index="01" label={howIWork.label} title={howIWork.title} intro={howIWork.body} />
                <Reveal className="mt-16 sm:mt-20">
                    <ProcessRail steps={howIWork.steps.map((s) => ({ title: s.value, eyebrow: s.label, body: s.copy }))} />
                </Reveal>
            </div>
        </section>
    );
}

/** The case studies as a hairline grid whose artwork follows the pointer in and out. */
function SelectedWork() {
    return (
        <section className="relative bg-canvas-alt py-28 sm:py-36">
            <div className="container-x">
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <SectionHeading index="02" label={projectsIntro.label} title={projectsIntro.title} intro={projectsIntro.body} />
                    <Reveal delay={0.2} className="shrink-0">
                        <Link to="/projects" className="group inline-flex min-h-11 items-center gap-2 font-semibold text-fg-2 transition-colors hover:text-fg">
                            All case studies
                            <Icon name="ArrowRight" size={18} className="transition-transform duration-500 ease-in-out group-hover:translate-x-1.5" />
                        </Link>
                    </Reveal>
                </div>

                <Reveal className="mt-14 sm:mt-16">
                    <DirectionGrid
                        className="sm:grid-cols-2"
                        items={projects.map((p) => ({
                            to: `/projects#${p.id}`,
                            label: p.title,
                            eyebrow: p.signal,
                            summary: p.result,
                            meta: p.tags.join(' · '),
                            media: <ProjectMedia project={p} className="aspect-[16/10]" />,
                        }))}
                    />
                </Reveal>
            </div>
        </section>
    );
}
