export default function Logo({ size = 32 }: { size?: number }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Amarnath Sathani logo"
            style={{ color: 'rgb(var(--color-accent))' }}
        >
            <path
                d="M20 2 L36 11 L36 29 L20 38 L4 29 L4 11 Z"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinejoin="round"
                opacity="0.4"
            />
            <path
                d="M10 30 L20 8 L30 30 M14 23 L26 23"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <circle cx="20" cy="8" r="2.4" fill="rgb(var(--color-background))" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="10" cy="30" r="2.4" fill="rgb(var(--color-background))" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="30" cy="30" r="2.4" fill="rgb(var(--color-background))" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    );
}
