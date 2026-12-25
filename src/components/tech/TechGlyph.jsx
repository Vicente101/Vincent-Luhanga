// Line glyphs for the technologies in the stack, drawn on a 48 by 48 grid in currentColor.
// Styled by the .tech-glyph / .stack-node-icon rules in index.css.

export default function TechGlyph({ type }) {
    if (type === 'react') {
        return (
            <>
                <ellipse cx="24" cy="24" rx="19" ry="7.2" />
                <ellipse cx="24" cy="24" rx="19" ry="7.2" transform="rotate(60 24 24)" />
                <ellipse cx="24" cy="24" rx="19" ry="7.2" transform="rotate(120 24 24)" />
                <circle cx="24" cy="24" r="3.2" className="tech-glyph-fill" />
            </>
        );
    }

    if (type === 'javascript' || type === 'typescript') {
        return (
            <>
                <rect x="6" y="6" width="36" height="36" rx="5" />
                <text x="24" y="31">{type === 'javascript' ? 'JS' : 'TS'}</text>
            </>
        );
    }

    if (type === 'html' || type === 'css') {
        return (
            <>
                <path d="M9 5h30l-3 34-12 4-12-4z" />
                <path d="M15 13h19l-.7 7H22l.5 5h10.3l-1.1 9-7.7 2.5-7.6-2.5-.5-5" />
                <text x="24" y="19">{type === 'html' ? '5' : '3'}</text>
            </>
        );
    }

    if (type === 'tailwind') {
        return (
            <>
                <path d="M7 19c4.5-7 10-9 16.5-5.5 3.8 2 5.6 5 9.7 5 3.2 0 5.7-1.5 7.8-4.5-4.5 8.8-10.8 11.2-18.1 6.8C19.6 18.8 17.8 17 15 17c-3 0-5.7.7-8 2Z" />
                <path d="M7 31c4.5-7 10-9 16.5-5.5 3.8 2 5.6 5 9.7 5 3.2 0 5.7-1.5 7.8-4.5-4.5 8.8-10.8 11.2-18.1 6.8C19.6 30.8 17.8 29 15 29c-3 0-5.7.7-8 2Z" />
            </>
        );
    }

    if (type === 'supabase') {
        return <path d="M27 5 10 28h13l-2 15 17-24H25z" />;
    }

    if (type === 'laravel') {
        return (
            <>
                <path d="m6 12 10-5 10 5v12l-10 5-10-5z" />
                <path d="m26 18 9-4 7 4v10l-9 5-7-4M16 29v10l9 4 8-5v-5M6 12l10 6 10-6M16 18v11" />
            </>
        );
    }

    if (type === 'mysql') {
        return (
            <>
                <ellipse cx="24" cy="12" rx="15" ry="6" />
                <path d="M9 12v11c0 3.3 6.7 6 15 6s15-2.7 15-6V12M9 23v11c0 3.3 6.7 6 15 6s15-2.7 15-6V23" />
                <path d="m31 31 4 3 5-2" />
            </>
        );
    }

    if (type === 'git') {
        return (
            <>
                <path d="M14 10v19c0 5 4 9 9 9h3M14 19h13c4 0 7 3 7 7v3" />
                <circle cx="14" cy="9" r="4" />
                <circle cx="34" cy="33" r="4" />
                <circle cx="29" cy="19" r="4" />
            </>
        );
    }

    if (type === 'claude') {
        return (
            <>
                <path d="M24 7v34M7 24h34M12 12l24 24M36 12 12 36" />
                <circle cx="24" cy="24" r="4" className="tech-glyph-fill" />
            </>
        );
    }

    if (type === 'codex') {
        return (
            <>
                <rect x="6" y="9" width="36" height="30" rx="6" />
                <path d="m14 19 7 5-7 5M24 31h10" />
            </>
        );
    }

    if (type === 'copilot') {
        return (
            <>
                <path d="M9 25c0-9.4 6.7-16 15-16s15 6.6 15 16v5c0 5-6.7 9-15 9s-15-4-15-9z" />
                <rect x="13" y="19" width="9.5" height="8" rx="3" />
                <rect x="25.5" y="19" width="9.5" height="8" rx="3" />
                <path d="M19 33v2.5M29 33v2.5" />
            </>
        );
    }

    if (type === 'java') {
        return (
            <>
                <path d="M12 21h21v8a9 9 0 0 1-9 9h-3a9 9 0 0 1-9-9z" />
                <path d="M33 24h2.5a4.5 4.5 0 0 1 0 9H32M9 42h27" />
                <path d="M18 8c-2.4 2.6 2.4 4.4 0 7.5M24.5 6c-2.4 2.6 2.4 4.4 0 7.5M31 8c-2.4 2.6 2.4 4.4 0 7.5" />
            </>
        );
    }

    if (type === 'php') {
        return (
            <>
                <ellipse cx="24" cy="24" rx="20" ry="12" />
                <text x="24" y="29">PHP</text>
            </>
        );
    }

    if (type === 'sqlite') {
        return (
            <>
                <ellipse cx="19" cy="12" rx="12" ry="5" />
                <path d="M7 12v22c0 2.8 5.4 5 12 5M31 12v5M7 23c0 2.8 5.4 5 12 5" />
                <path d="M42 15c-8.5 1.5-14.5 8-16.5 18.5L24 43M42 15c.5 9.5-5 16.5-14.6 18.4" />
            </>
        );
    }

    if (type === 'aiven') {
        return (
            <>
                <path d="M13 30c0-5 4.9-8 11-8s11 3 11 8-4.9 8-11 8-11-3-11-8Z" />
                <path d="M15 25c-5-1.5-8-6-6-11 1.2 2.6 3.5 3.8 6 3.2M33 25c5-1.5 8-6 6-11-1.2 2.6-3.5 3.8-6 3.2" />
                <path d="m14 34-6 3M34 34l6 3M17 37l-3 5M31 37l3 5M21 22v-4M27 22v-4" />
            </>
        );
    }

    if (type === 'aws') {
        return (
            <>
                <text x="24" y="25">aws</text>
                <path d="M9 31c9 5.5 21 5.5 30 0M34.5 28.5l4.5 2.5-3 4" />
            </>
        );
    }

    if (type === 'netlify') {
        return (
            <>
                <path d="M24 5 43 24 24 43 5 24z" />
                <path d="M17 26 26 17l5 11z" />
                <circle cx="17" cy="26" r="2.6" className="tech-glyph-fill" />
                <circle cx="26" cy="17" r="2.6" className="tech-glyph-fill" />
                <circle cx="31" cy="28" r="2.6" className="tech-glyph-fill" />
            </>
        );
    }

    if (type === 'cloudflare') {
        return <path d="M12 33h25.5a6.5 6.5 0 0 0 .8-12.95A11 11 0 0 0 17.4 17 8 8 0 0 0 12 33ZM6 39h22M32 39h5" />;
    }

    if (type === 'render') {
        return (
            <>
                <rect x="7" y="27" width="34" height="13" rx="3" />
                <path d="M24 21V7M17 14l7-7 7 7M22 33.5h12" />
                <circle cx="14" cy="33.5" r="2" className="tech-glyph-fill" />
            </>
        );
    }

    return <path d="m17 12-9 12 9 12M31 12l9 12-9 12M27 8l-6 32" />;
}
