'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import clsx from 'clsx';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

const links = [
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#ai', label: 'AI Quality' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' }
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header
            className={clsx(
                'fixed top-0 left-0 right-0 z-40 transition-all duration-200',
                scrolled
                    ? 'bg-background/85 backdrop-blur-md border-b border-border'
                    : 'bg-transparent'
            )}
        >
            <div className="container-narrow flex items-center justify-between h-16">
                <a href="#home" aria-label="Home" className="flex items-center">
                    <Logo size={32} />
                </a>

                <nav className="hidden md:flex items-center gap-1">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="px-3 py-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a href="/resume" className="ml-2 btn-primary py-2 px-4">
                        Resume
                    </a>
                    <div className="ml-2">
                        <ThemeToggle />
                    </div>
                </nav>

                <div className="md:hidden flex items-center gap-1">
                    <button
                        onClick={() => setOpen(!open)}
                        className="text-text-primary p-1"
                        aria-label="Toggle menu"
                    >
                        {open ? <X size={22} /> : <Menu size={22} />}
                    </button>
                    <ThemeToggle />
                </div>
            </div>

            {open && (
                <nav className="md:hidden bg-background border-t border-border">
                    <div className="flex flex-col px-6 py-4 gap-1">
                        {links.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="py-2 text-text-secondary hover:text-text-primary"
                            >
                                {link.label}
                            </a>
                        ))}
                        <a
                            href="/resume"
                            onClick={() => setOpen(false)}
                            className="btn-primary mt-3 self-start"
                        >
                            Resume
                        </a>
                    </div>
                </nav>
            )}
        </header>
    );
}
