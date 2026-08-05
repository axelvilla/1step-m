type IconProps = {
    className?: string;
};

export function IconCross({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className} aria-hidden="true">
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
        </svg>
    );
}

export function IconHourglass({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M6 3h12L7 21h10L6 3z" />
        </svg>
    );
}

export function IconTrendDown({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <polyline points="4,6 10,14 14,10 20,18" />
            <polyline points="14,18 20,18 20,12" />
        </svg>
    );
}

export function IconScatter({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
            <circle cx="5" cy="6" r="1.4" />
            <circle cx="14" cy="4" r="1.4" />
            <circle cx="19" cy="10" r="1.4" />
            <circle cx="6" cy="15" r="1.4" />
            <circle cx="13" cy="18" r="1.4" />
            <circle cx="18" cy="16" r="1.4" />
        </svg>
    );
}

export function IconGear({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className} aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <line x1="12" y1="2" x2="12" y2="5" />
            <line x1="12" y1="19" x2="12" y2="22" />
            <line x1="2" y1="12" x2="5" y2="12" />
            <line x1="19" y1="12" x2="22" y2="12" />
            <line x1="5.6" y1="5.6" x2="7.8" y2="7.8" />
            <line x1="16.2" y1="16.2" x2="18.4" y2="18.4" />
            <line x1="5.6" y1="18.4" x2="7.8" y2="16.2" />
            <line x1="16.2" y1="7.8" x2="18.4" y2="5.6" />
        </svg>
    );
}

export function IconLayout({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <rect x="3.5" y="4" width="17" height="16" rx="1.5" />
            <line x1="3.5" y1="9" x2="20.5" y2="9" />
        </svg>
    );
}

export function IconBolt({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <polygon points="13,2 4,14 11,14 10,22 20,9 13,9" />
        </svg>
    );
}

export function IconLink({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M9 15l6-6" />
            <path d="M8 17a4 4 0 0 1 0-6l2-2a4 4 0 0 1 6 0" />
            <path d="M16 9a4 4 0 0 1 0 6l-2 2a4 4 0 0 1-6 0" />
        </svg>
    );
}

export function IconShield({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6z" />
        </svg>
    );
}

export function IconCheck({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <polyline points="4,13 9,18 20,6" />
        </svg>
    );
}

export function IconMic({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <rect x="9" y="2" width="6" height="12" rx="3" />
            <path d="M5 11a7 7 0 0 0 14 0" />
            <line x1="12" y1="18" x2="12" y2="22" />
            <line x1="8" y1="22" x2="16" y2="22" />
        </svg>
    );
}

export function IconSparkle({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
            <path d="M19 3v3" />
            <path d="M17.5 4.5h3" />
        </svg>
    );
}
