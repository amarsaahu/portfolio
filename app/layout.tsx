import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap'
});

const jetbrains = JetBrains_Mono({
    subsets: ['latin'],
    variable: '--font-jetbrains',
    display: 'swap'
});

export const metadata: Metadata = {
    title: 'Amarnath Sathani | Quality Assurance Lead',
    description:
        'Quality Assurance Lead with 10+ years of experience leading product quality for enterprise SaaS — test strategy, automation, release ownership, and AI quality engineering.',
    keywords: [
        'Quality Engineering',
        'AI Quality Engineering',
        'RAG Validation',
        'LLM Testing',
        'Qdrant',
        'Vector Databases',
        'Quality Assurance Lead',
        'Test Automation',
        'AccelQ',
        'Backend Testing',
        'GenAI',
        'Enterprise SaaS QE'
    ],
    authors: [{ name: 'Amarnath Sathani' }],
    openGraph: {
        title: 'Amarnath Sathani | Quality Assurance Lead',
        description:
            'Quality Assurance Lead with 10+ years of experience leading product quality for enterprise SaaS — test strategy, automation, release ownership, and AI quality engineering.',
        type: 'website',
        siteName: 'Amarnath Sathani — Portfolio'
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Amarnath Sathani | Quality Assurance Lead',
        description:
            'Quality Assurance Lead with 10+ years of experience leading product quality for enterprise SaaS — test strategy, automation, release ownership, and AI quality engineering.'
    }
};

const themeInitScript = `
(function() {
    try {
        var stored = localStorage.getItem('theme');
        var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        var resolved;
        if (stored === 'light' || stored === 'dark') {
            resolved = stored;
        } else if (stored === 'system') {
            resolved = systemDark ? 'dark' : 'light';
        } else {
            resolved = 'dark';
        }
        document.documentElement.setAttribute('data-theme', resolved);
    } catch (e) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={`${inter.variable} ${jetbrains.variable}`} suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
            </head>
            <body>{children}</body>
        </html>
    );
}
