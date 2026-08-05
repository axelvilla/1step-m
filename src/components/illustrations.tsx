type IllustrationProps = {
    className?: string;
};

export function HeroIllustration({ className }: IllustrationProps) {
    return (
        <svg viewBox="0 0 480 420" fill="none" className={className} aria-hidden="true">
            <polygon points="240,40 330,220 150,220" stroke="#2F5D45" strokeWidth="1.5" />
            <polygon points="130,200 210,380 50,380" stroke="#14140F" strokeWidth="1.5" strokeOpacity="0.35" />
            <polygon points="350,200 430,380 270,380" stroke="#14140F" strokeWidth="1.5" strokeOpacity="0.35" />
        </svg>
    );
}

export function SolutionIllustration({ className }: IllustrationProps) {
    return (
        <svg viewBox="0 0 480 420" fill="none" className={className} aria-hidden="true">
            <polygon points="90,60 230,60 160,190" stroke="#14140F" strokeWidth="1.5" strokeOpacity="0.35" />
            <polygon points="270,120 420,120 345,270" stroke="#2F5D45" strokeWidth="1.5" />
            <polygon points="150,230 300,230 225,370" stroke="#14140F" strokeWidth="1.5" strokeOpacity="0.35" />
        </svg>
    );
}