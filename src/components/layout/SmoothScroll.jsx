import { ReactLenis } from 'lenis/react';
import { useReducedMotion } from 'motion/react';

/**
 * Site-wide inertial smooth scrolling (Lenis, MIT). Turned off for people who prefer reduced motion,
 * and touch devices keep their native scrolling.
 */
export default function SmoothScroll({ children }) {
    const reduce = useReducedMotion();
    if (reduce) return children;
    return (
        <ReactLenis root options={{ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true }}>
            {children}
        </ReactLenis>
    );
}
