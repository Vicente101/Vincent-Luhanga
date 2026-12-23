import { ICONS } from './icons';

// Iconsax "Linear" icons only: thin single-weight strokes, never on a filled background.
// The paths are inlined in ./icons.js (trusted, static markup), so the icon library is not shipped.
export default function Icon({ name, size = 22, className = '', ...rest }) {
    const paths = ICONS[name];
    if (!paths) return null;
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            className={className}
            aria-hidden="true"
            focusable="false"
            {...rest}
            dangerouslySetInnerHTML={{ __html: paths }}
        />
    );
}
