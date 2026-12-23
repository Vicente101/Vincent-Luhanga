import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';
import { EASE } from '../../lib/motion';

/*
  Card designs, rebuilt from free component libraries (no gradients, square corners):
  - HoverGrid: Aceternity UI "Card Hover Effect". A soft highlight glides from card to card under the
    pointer and fades away when it leaves the grid.
  All transitions ease in and ease out.
*/

/**
 * Grid whose items share one sliding highlight. `render(item, i)` draws each card's content;
 * `cardClassName` styles the card surface; `highlightClassName` the highlight behind it;
 * `itemClassName(item, i)` sizes a grid cell (for example a full-width last card).
 */
export function HoverGrid({
    items,
    render,
    getKey = (_, i) => i,
    className = '',
    cardClassName = '',
    highlightClassName = 'bg-fg/7',
    itemClassName = () => '',
}) {
    const id = useId();
    const [hovered, setHovered] = useState(null);
    return (
        <ul className={`grid ${className}`} onMouseLeave={() => setHovered(null)}>
            {items.map((item, i) => (
                <li key={getKey(item, i)} className={`relative p-1.5 ${itemClassName(item, i)}`} onMouseEnter={() => setHovered(i)}>
                    <AnimatePresence>
                        {hovered === i && (
                            <motion.span
                                layoutId={`hover-${id}`}
                                className={`absolute inset-0 ${highlightClassName}`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1, transition: { duration: 0.3, ease: EASE } }}
                                exit={{ opacity: 0, transition: { duration: 0.3, ease: EASE, delay: 0.15 } }}
                                transition={{ layout: { duration: 0.45, ease: EASE } }}
                                aria-hidden="true"
                            />
                        )}
                    </AnimatePresence>
                    <div className={`relative z-10 h-full ring-1 transition-colors duration-500 ease-in-out ${cardClassName}`}>
                        {render(item, i)}
                    </div>
                </li>
            ))}
        </ul>
    );
}
