/**
 * Text that rolls up to a copy of itself on hover. The parent needs the `group` class.
 * The duplicate is aria-hidden so screen readers read the label once.
 */
export default function RollText({ children, className = '' }) {
    return (
        <span className={`relative inline-flex overflow-hidden ${className}`}>
            <span className="block transition-transform duration-500 ease-in-out group-hover:-translate-y-full motion-reduce:transition-none">
                {children}
            </span>
            <span
                aria-hidden="true"
                className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-in-out group-hover:translate-y-0 motion-reduce:transition-none"
            >
                {children}
            </span>
        </span>
    );
}
