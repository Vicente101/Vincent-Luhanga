import { moreProjects, moreProjectsIntro, person, projects, projectsIntro, skillGroups, skillsIntro } from '../content/site';
import { usePageMeta } from '../hooks/usePageMeta';
import { Link } from '../lib/router';
import PageHeader from '../components/layout/PageHeader';
import StackConstellation from '../components/tech/StackConstellation';
import Button from '../components/ui/Button';
import { HoverGrid } from '../components/ui/Cards';
import Icon from '../components/ui/Icon';
import ProjectMedia from '../components/ui/ProjectMedia';
import { Reveal, SplitWords } from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';

export default function ProjectsPage() {
    usePageMeta({ title: `Projects | ${person.name}`, description: projectsIntro.body });

    return (
        <>
            <PageHeader dark eyebrow={projectsIntro.label} title={projectsIntro.title} intro={projectsIntro.body} aside={<StackConstellation />}>
                <div className="mt-10">
                    <Button to="/experience" variant="secondary">
                        View experience
                    </Button>
                </div>
                <nav aria-label="Case studies on this page" className="mt-10 flex flex-wrap gap-2">
                    {projects.map((p, i) => (
                        <Link
                            key={p.id}
                            to={`/projects#${p.id}`}
                            className={JUMP}
                        >
                            <span className="text-xs text-accent tabular-nums">0{i + 1}</span>
                            {p.title}
                        </Link>
                    ))}
                    <Link to="/projects#more-projects" className={JUMP}>
                        <span className="text-xs text-accent tabular-nums">+{moreProjects.length}</span>
                        More projects
                    </Link>
                </nav>
            </PageHeader>

            <section className="bg-canvas">
                <div className="container-x">
                    {projects.map((p, i) => (
                        <CaseStudy key={p.id} project={p} i={i} n={projects.length} />
                    ))}
                </div>
            </section>

            <MoreProjects />

            <Skills />
        </>
    );
}

const JUMP =
    'inline-flex min-h-11 items-center gap-2.5 px-4 text-sm font-semibold text-fg-2 ring-1 ring-line-strong transition-colors duration-300 ease-in-out ring-inset hover:bg-fg hover:text-canvas hover:ring-fg';

const SECTIONS = [
    ['Gap', 'problem'],
    ['System Overview', 'result'],
    ['Technical Focus', 'detail'],
];

/**
 * One case study: the title, stack and links stay in view on the left while the recording or artwork opens out
 * and the Gap, System Overview and Technical Focus scroll past on the right.
 */
function CaseStudy({ project: p, i, n }) {
    const titleId = `${p.id}-title`;
    return (
        <article id={p.id} aria-labelledby={titleId} className="scroll-mt-24 border-t border-line py-20 first:border-t-0 sm:py-28">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-5">
                    <div className="lg:sticky lg:top-28">
                        <Reveal>
                            <p className="eyebrow flex flex-wrap items-center gap-3 text-accent">
                                <span className="tabular-nums">
                                    0{i + 1} / 0{n}
                                </span>
                                <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
                                {p.signal}
                            </p>
                        </Reveal>
                        <SplitWords id={titleId} text={p.title} className="mt-5 text-4xl leading-[1.02] font-bold sm:text-5xl xl:text-[3.6rem]" />
                        <Reveal delay={0.1}>
                            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technologies">
                                {p.tags.map((tag) => (
                                    <li key={tag} className="px-3 py-1.5 text-sm font-medium text-fg-2 ring-1 ring-line-strong ring-inset">
                                        {tag}
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-8 flex flex-wrap items-center gap-3">
                                {p.status && (
                                    <span className="inline-flex min-h-11 items-center gap-2.5 px-4 py-2 text-sm font-semibold text-fg ring-1 ring-line-strong ring-inset">
                                        <span className="size-2 shrink-0 rounded-full bg-amber text-amber animate-pulse-dot" aria-hidden="true" />
                                        {p.status}
                                    </span>
                                )}
                                {p.liveUrl && (
                                    <Button href={p.liveUrl} icon="external">
                                        View live product
                                    </Button>
                                )}
                                {p.repoUrl && (
                                    <Button href={p.repoUrl} variant="secondary" icon="external">
                                        Source code
                                    </Button>
                                )}
                            </div>
                        </Reveal>
                    </div>
                </div>

                <div className="min-w-0 lg:col-span-7">
                    <ProjectMedia project={p} className="aspect-[900/560]" />
                    <dl className="mt-10 border-t border-line">
                        {SECTIONS.map(([label, key], j) => (
                            <Reveal key={key} className="grid gap-3 border-b border-line py-7 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
                                <dt className="eyebrow flex items-center gap-3 text-fg-3 sm:pt-1.5">
                                    <span className="text-accent tabular-nums">0{j + 1}</span>
                                    {label}
                                </dt>
                                <dd className="text-lg leading-relaxed text-fg-2">{p[key]}</dd>
                            </Reveal>
                        ))}
                    </dl>
                </div>
            </div>
        </article>
    );
}

/**
 * Work whose source code is private or belongs to the company: each card shows the project's
 * logo on a stage in its colours, says what it does and why there is no source link.
 */
function MoreProjects() {
    return (
        <section id="more-projects" aria-labelledby="more-projects-title" className="scroll-mt-24 bg-canvas">
            <div className="container-x border-t border-line py-20 sm:py-28">
                <SectionHeading id="more-projects-title" label={moreProjectsIntro.label} title={moreProjectsIntro.title} intro={moreProjectsIntro.body} />
                <ul className="mt-14 grid gap-x-10 gap-y-16 sm:mt-16 md:grid-cols-2">
                    {moreProjects.map((p) => (
                        <MoreProject key={p.id} project={p} />
                    ))}
                </ul>
            </div>
        </section>
    );
}

function MoreProject({ project: p }) {
    return (
        <Reveal as="li" id={p.id} className="flex scroll-mt-24 flex-col">
            <ProjectMedia project={p} className="aspect-[16/10]" />
            <p className="eyebrow mt-7 text-accent">{p.signal}</p>
            <h3 className="mt-3 text-2xl leading-tight font-bold tracking-tight sm:text-[1.75rem]">{p.title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-fg-2">{p.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                {p.tags.map((tag) => (
                    <li key={tag} className="px-3 py-1.5 text-sm font-medium text-fg-2 ring-1 ring-line-strong ring-inset">
                        {tag}
                    </li>
                ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-6 text-sm font-semibold text-fg-2">
                <span className="inline-flex items-center gap-2">
                    <Icon name="Lock" size={16} className="shrink-0 text-accent" />
                    {p.access}, source not public
                </span>
                {p.status && (
                    <span className="inline-flex items-center gap-2.5">
                        <span className="size-2 shrink-0 rounded-full bg-amber text-amber animate-pulse-dot" aria-hidden="true" />
                        {p.status}
                    </span>
                )}
            </div>
        </Reveal>
    );
}

/** Skill groups sharing one gliding highlight (Aceternity UI "Card Hover Effect"). */
function Skills() {
    const last = skillGroups.length - 1;
    return (
        <section className="bg-canvas-alt py-28 sm:py-36">
            <div className="container-x">
                <SectionHeading label={skillsIntro.label} title={skillsIntro.title} />
                <Reveal className="mt-14 sm:mt-16">
                    <HoverGrid
                        items={skillGroups}
                        getKey={(g) => g.title}
                        className="-m-1.5 sm:grid-cols-2 lg:grid-cols-4"
                        cardClassName="bg-surface ring-line"
                        highlightClassName="bg-accent-2/15"
                        itemClassName={(_, i) => (i === last ? 'sm:col-span-2 lg:col-span-4' : '')}
                        render={(g, i) => (
                            <div className="flex h-full flex-col p-6 sm:p-7">
                                <p className="eyebrow flex items-center gap-3 text-accent">
                                    <span className="tabular-nums">0{i + 1}</span>
                                    <span className="h-px w-6 bg-current opacity-50" aria-hidden="true" />
                                </p>
                                <h3 className="mt-4 text-xl font-bold tracking-tight">{g.title}</h3>
                                <ul className="mt-6 flex flex-wrap gap-2">
                                    {g.items.map((item) => (
                                        <li key={item} className="px-3 py-1.5 text-sm font-medium text-fg-2 ring-1 ring-line-strong ring-inset">
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    />
                </Reveal>
            </div>
        </section>
    );
}
