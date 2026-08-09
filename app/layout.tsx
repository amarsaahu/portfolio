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
    title: 'Amarnath Sathani | AI Quality Engineering Lead',
    description:
        'Quality Assurance Lead with 9+ years of experience in AI/GenAI testing, RAG validation, vector databases, backend systems, and enterprise SaaS quality engineering.',
    keywords: [
        'AI Quality Engineering',
        'RAG Validation',
        'LLM Testing',
        'Qdrant',
        'Vector Databases',
        'SDET',
        'Test Automation',
        'AccelQ',
        'Backend Testing',
        'GenAI'
    ],
    authors: [{ name: 'Amarnath Sathani' }],
    openGraph: {
        title: 'Amarnath Sathani | AI Quality Engineering Lead',
        description: 'AI Quality Engineering | RAG Validation | Enterprise SaaS QE',
        type: 'website'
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
