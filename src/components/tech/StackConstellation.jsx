import { useEffect, useRef, useState } from 'react';
import { technologyStack } from '../../content/site';
import TechGlyph from './TechGlyph';

/**
 * The engineering toolkit as a slowly turning ring of sixteen technologies. It turns only while it
 * is on screen; prefers-reduced-motion stops it. Styles: .stack-* in index.css.
 */
export default function StackConstellation({ className = '' }) {
    const ref = useRef(null);
    const [orbiting, setOrbiting] = useState(true);

    useEffect(() => {
        const el = ref.current;
        if (!el || !('IntersectionObserver' in window)) return undefined;
        const observer = new IntersectionObserver(([entry]) => setOrbiting(entry.isIntersecting), { threshold: 0.15 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className={`stack-constellation ${orbiting ? 'is-orbiting' : ''} ${className}`} role="group" aria-label="Technology stack">
            <div className="stack-orbit stack-orbit-outer" aria-hidden="true" />
            <div className="stack-orbit stack-orbit-inner" aria-hidden="true" />
            <div className="stack-core" aria-hidden="true">
                <span>&lt;/&gt;</span>
                <strong>Full-stack</strong>
                <small>Engineering toolkit</small>
            </div>
            <ul className="stack-node-list">
                {technologyStack.map((technology) => (
                    <li
                        className="stack-node"
                        key={technology.id}
                        style={{
                            '--stack-x': `${technology.x}%`,
                            '--stack-y': `${technology.y}%`,
                            '--stack-color': technology.color,
                        }}
                    >
                        <span className="stack-node-content">
                            <span className="stack-node-icon">
                                <svg viewBox="0 0 48 48" role="img" aria-label={technology.label}>
                                    <TechGlyph type={technology.id} />
                                </svg>
                            </span>
                            <span className="stack-node-label" aria-hidden="true">
                                {technology.label}
                            </span>
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
