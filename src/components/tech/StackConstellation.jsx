import { useEffect, useRef, useState } from 'react';
import { technologyStack } from '../../content/site';
import TechGlyph from './TechGlyph';

// Data and hosting sit on the inner ring; the languages, frameworks and tools they serve on the outer.
const INNER = new Set(['Database', 'Managed databases', 'Cloud platform', 'Web hosting', 'Cloud hosting', 'CDN & DNS']);
const outer = technologyStack.filter((t) => !INNER.has(t.kind));
const inner = technologyStack.filter((t) => INNER.has(t.kind));

/** Spread a ring's nodes evenly from the top, as percentages of the node list's box. */
const place = (items, radius, start) =>
    items.map((t, i) => {
        const angle = start + (i / items.length) * 2 * Math.PI - Math.PI / 2;
        return { ...t, x: +(50 + radius * Math.cos(angle)).toFixed(2), y: +(50 + radius * Math.sin(angle)).toFixed(2) };
    });

// Radii are in the node list's units (it spans 84% of the panel). The inner one sits on the drawn
// inner orbit (.stack-orbit-inner, 41% of the panel) and keeps its nodes clear of the outer ring at any angle.
const NODES = [...place(outer, 42, 0), ...place(inner, 24.4, Math.PI / outer.length).map((t) => ({ ...t, inner: true }))];

/**
 * The engineering toolkit as two slowly turning rings of technologies. It turns only while it is on
 * screen; prefers-reduced-motion stops it. Styles: .stack-* in index.css.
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
                {NODES.map((technology) => (
                    <li
                        className={`stack-node ${technology.inner ? 'is-inner' : ''}`}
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
