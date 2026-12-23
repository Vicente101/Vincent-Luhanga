// The VL monogram from the favicon: the V's right arm runs into the L's stem. The V follows the
// text colour and the L takes the accent, so the mark matches the two-tone name in the CV.
// The boot splash in index.html draws the same shapes stroke by stroke before filling them in.

export const MONOGRAM_V = 'M15 18h6.6l6.2 18.4L34 18h6.6L30.8 46h-5.6L15 18Z';
export const MONOGRAM_L = 'M34.6 18h6v22.4h11.6V46H34.6V18Z';

export function Monogram({ className = '', framed = true }) {
    return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
            {framed && <rect x="0.75" y="0.75" width="62.5" height="62.5" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.5" />}
            <path d={MONOGRAM_V} fill="currentColor" />
            <path d={MONOGRAM_L} className="fill-accent" />
        </svg>
    );
}

/** Monogram plus the two-tone name, for the navigation and footer. */
export function Wordmark({ className = '', markClassName = 'size-9' }) {
    return (
        <span className={`inline-flex items-center gap-3 ${className}`}>
            <Monogram className={`shrink-0 ${markClassName}`} />
            {/* Two lines on the narrowest phones, so the bar still fits its buttons at 320px */}
            <span className="font-display text-[0.95rem] leading-none font-bold tracking-[0.08em] uppercase max-[400px]:text-[0.85rem] max-[400px]:leading-[1.15] sm:text-base">
                Vincent <span className="text-accent max-[400px]:block">Luhanga</span>
            </span>
        </span>
    );
}
