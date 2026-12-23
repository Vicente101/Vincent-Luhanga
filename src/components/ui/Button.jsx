import { Link } from '../../lib/router';
import Icon from './Icon';

/*
  Buttons: compact, nearly square (2px corners), flat colour with no shadow or glow. Primary is a
  solid fill that deepens on hover; secondary is a hairline outline that fills in on hover; ghost
  is text with a faint hover tint. The icon nudges in its own direction on hover. Colours come from
  theme tokens, so the same button is correct in day mode, night mode and always-dark sections.
*/
const VARIANTS = {
    primary: 'bg-primary text-on-primary hover:bg-primary-hover',
    secondary: 'text-fg ring-1 ring-inset ring-line-strong hover:bg-fg hover:text-canvas hover:ring-fg',
    ghost: 'text-fg hover:bg-fg/6',
};

const SIZES = {
    sm: 'h-9 px-4 text-[0.85rem]',
    md: 'h-11 px-5 text-sm',
    lg: 'h-12 px-6 text-[0.95rem]',
};

// Which icon each kind of button shows, and how it moves on hover.
const ICON_KINDS = {
    arrow: { name: 'ArrowRight', cls: 'group-hover:translate-x-1' },
    external: { name: 'ArrowRight', cls: '-rotate-45 group-hover:rotate-0' },
    download: { name: 'DocumentDownload', cls: 'group-hover:translate-y-0.5' },
};

/**
 * Renders an in-app <Link> for `to`, an <a> for `href`, otherwise a <button>.
 * `icon` is 'arrow' (default), 'external', 'download' or null.
 */
export default function Button({
    to,
    href,
    children,
    variant = 'primary',
    size = 'md',
    icon = 'arrow',
    className = '',
    type = 'button',
    ...rest
}) {
    const cls = `group relative inline-flex shrink-0 items-center justify-center gap-2 rounded-xs font-semibold whitespace-nowrap transition-[background-color,color,box-shadow] duration-300 ease-in-out select-none disabled:pointer-events-none disabled:opacity-60 ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
    const kind = icon && ICON_KINDS[icon];

    const inner = (
        <>
            <span>{children}</span>
            {kind && (
                <Icon
                    name={kind.name}
                    size={size === 'lg' ? 17 : 15}
                    className={`-mr-0.5 transition-[translate,rotate] duration-300 ease-in-out ${kind.cls}`}
                />
            )}
        </>
    );

    if (to) {
        return (
            <Link to={to} className={cls} {...rest}>
                {inner}
            </Link>
        );
    }
    if (href) {
        const external = /^https?:/.test(href);
        return (
            <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>
                {inner}
            </a>
        );
    }
    return (
        <button type={type} className={cls} {...rest}>
            {inner}
        </button>
    );
}
