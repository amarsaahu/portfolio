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
    title: 'Amar Saahu | Quality Engineering Lead',
    description:
        'Quality Engineering Lead with 9+ years of experience in test architecture, automation, SaaS quality, AI quality engineering, and scalable testing systems.',
    keywords: [
        'Quality Engineering',
        'AI Quality Engineering',
        'RAG Validation',
        'LLM Testing',
        'Qdrant',
        'Vector Databases',
        'Senior SDET',
        'Test Automation',
        'AccelQ',
        'Backend Testing',
        'GenAI',
        'Enterprise SaaS QE'
    ],
    authors: [{ name: 'Amarnath Sathani' }],
    openGraph: {
        title: 'Amar Saahu | Quality Engineering Lead',
        description:
            'Quality Engineering Lead with 9+ years of experience in test architecture, automation, SaaS quality, AI quality engineering, and scalable testing systems.',
        type: 'website',
        siteName: 'Amar Saahu — Portfolio'
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Amar Saahu | Quality Engineering Lead',
        description:
            'Quality Engineering Lead with 9+ years of experience in test architecture, automation, SaaS quality, AI quality engineering, and scalable testing systems.'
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
