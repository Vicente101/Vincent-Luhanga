import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import BrandStage from './BrandStage';
import Icon from './Icon';
import { ClipReveal } from './Reveal';

/**
 * A project's picture: a screen recording when the project has one, otherwise its logo lit
 * straight on the page, otherwise its artwork. Each opens out as it scrolls in.
 */
export default function ProjectMedia({ project, className = '' }) {
    if (project.video) return <ProjectVideo {...project.video} title={project.title} className={`bg-ink-800 ${className}`} />;
    if (project.brand) {
        return (
            <ClipReveal className={className}>
                <BrandStage brand={project.brand} alt={`${project.title} logo`} className="size-full" />
            </ClipReveal>
        );
    }
    return (
        <ClipReveal className={`bg-ink-800 ${className}`}>
            <img src={project.image} alt="" className="size-full object-cover" loading="lazy" decoding="async" />
        </ClipReveal>
    );
}

/**
 * A silent screen recording that loops while it is on screen and pauses when scrolled away.
 * Nothing is downloaded until the frame is close to view. With reduced motion it rests on its
 * first frame until the visitor presses play. The corner button pauses or resumes it at any
 * time, since moving content that runs longer than five seconds needs a way to stop it.
 */
function ProjectVideo({ src, poster, title, className }) {
    const frame = useRef(null);
    const video = useRef(null);
    const reduce = useReducedMotion();
    const [near, setNear] = useState(false);
    const [playing, setPlaying] = useState(false);
    // A pause chosen by the visitor wins over scrolling back into view.
    const pausedByVisitor = useRef(false);

    const play = () => video.current?.play().catch(() => setPlaying(false));

    // Load the poster and video only once the frame is within a screen or so of view.
    useEffect(() => {
        if (near) return undefined;
        const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: '800px 0px' });
        observer.observe(frame.current);
        return () => observer.disconnect();
    }, [near]);

    // Play while at least a third of the frame is visible; pause when it leaves.
    useEffect(() => {
        if (!near) return undefined;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) video.current?.pause();
                else if (!reduce && !pausedByVisitor.current) play();
            },
            { threshold: 0.35 },
        );
        observer.observe(frame.current);
        return () => observer.disconnect();
    }, [near, reduce]);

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
        <div ref={frame}>
            <ClipReveal
                className={className}
                overlay={
                    <button
                        type="button"
                        onClick={toggle}
                        aria-label={`${playing ? 'Pause' : 'Play'} ${title} video`}
                        className="absolute right-3 bottom-3 grid size-11 place-items-center bg-ink-950/75 text-white ring-1 ring-white/20 backdrop-blur-sm transition-colors duration-300 ease-in-out ring-inset hover:bg-ink-950/95 sm:right-4 sm:bottom-4"
                    >
                        <Icon name={playing ? 'Pause' : 'Play'} size={18} />
                    </button>
                }
            >
                <video
                    ref={video}
                    className="size-full object-cover"
                    poster={near ? poster : undefined}
                    src={near ? src : undefined}
                    muted
                    loop
                    playsInline
                    preload="none"
                    disablePictureInPicture
                    aria-hidden="true"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                />
            </ClipReveal>
        </div>
    );
}
