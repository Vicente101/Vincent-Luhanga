import { AnimatePresence, motion } from 'motion/react';
import { EASE } from '../../lib/motion';
import { setTheme, useTheme } from '../../lib/theme';
import Icon from './Icon';

/** Sun / moon button that switches between day and night mode. Just the icon, no background. */
export default function ThemeToggle({ className = '' }) {
    const theme = useTheme();
    const next = theme === 'dark' ? 'light' : 'dark';
    const label = next === 'dark' ? 'Switch to night mode' : 'Switch to day mode';

    const onClick = (event) => {
        // Keyboard clicks have no pointer position, so grow the transition from the button itself.
        const r = event.currentTarget.getBoundingClientRect();
        const origin = event.clientX || event.clientY
            ? { x: event.clientX, y: event.clientY }
            : { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        setTheme(next, origin);
    };

    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={label}
            title={label}
            className={`relative grid size-11 place-items-center overflow-hidden text-fg-2 transition-colors duration-300 ease-in-out hover:text-fg ${className}`}
        >
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                    key={theme}
                    initial={{ y: 18, rotate: -90, opacity: 0 }}
                    animate={{ y: 0, rotate: 0, opacity: 1 }}
                    exit={{ y: -18, rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="grid place-items-center"
                >
                    <Icon name={theme === 'dark' ? 'Moon' : 'Sun'} size={20} />
                </motion.span>
            </AnimatePresence>
        </button>
    );
}
