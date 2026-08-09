'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

type Theme = 'light' | 'dark';
const STORAGE_KEY = 'theme';

function readStored(): Theme {
    if (typeof window === 'undefined') return 'dark';
    const s = localStorage.getItem(STORAGE_KEY);
    return s === 'light' ? 'light' : 'dark';
}

function prefersReducedMotion(): boolean {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

type Pulse = { id: number; x: number; y: number; toDark: boolean };

export default function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>('dark');
    const [mounted, setMounted] = useState(false);
    const [pulse, setPulse] = useState<Pulse | null>(null);
    const btnRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        setTheme(readStored());
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!mounted) return;
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(STORAGE_KEY, theme);
    }, [theme, mounted]);

    const toggle = () => {
        const next: Theme = theme === 'dark' ? 'light' : 'dark';
        setTheme(next);

        if (prefersReducedMotion()) return;

        const rect = btnRef.current?.getBoundingClientRect();
        const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40;
        const y = rect ? rect.top + rect.height / 2 : 40;
        setPulse({ id: Date.now(), x, y, toDark: next === 'dark' });
    };

    if (!mounted) {
        return <button aria-hidden className="w-9 h-9" tabIndex={-1} />;
    }

    const isDark = theme === 'dark';

    return (
        <>
            <button
                ref={btnRef}
                onClick={toggle}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                type="button"
                className="relative w-9 h-9 rounded-md text-text-secondary hover:text-text-primary hover:bg-surface-alt transition-colors flex items-center justify-center overflow-hidden"
            >
                <AnimatePresence mode="wait" initial={false}>
                    {isDark ? (
                        <motion.span
                            key="moon"
                            initial={{ opacity: 0, rotate: -45, scale: 0.6 }}
                            animate={{ opacity: 1, rotate: 0, scale: 1 }}
                            exit={{ opacity: 0, rotate: 45, scale: 0.6 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                            className="absolute"
                        >
                            <Moon size={18} />
                        </motion.span>
                    ) : (
                        <motion.span
                            key="sun"
                            initial={{ opacity: 0, rotate: 45, scale: 0.6 }}
                            animate={{ opacity: 1, rotate: 0, scale: 1 }}
                            exit={{ opacity: 0, rotate: -45, scale: 0.6 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                            className="absolute"
                        >
                            <Sun size={18} />
                        </motion.span>
                    )}
                </AnimatePresence>
            </button>

            <AnimatePresence>
                {pulse && (
                    <SoftPulse
                        key={pulse.id}
                        x={pulse.x}
                        y={pulse.y}
                        toDark={pulse.toDark}
                        onDone={() => setPulse(null)}
                    />
                )}
            </AnimatePresence>
        </>
    );
}

function SoftPulse({
    x,
    y,
    toDark,
    onDone
}: {
    x: number;
    y: number;
    toDark: boolean;
    onDone: () => void;
}) {
    // Warm gold when moving to dark (a soft sun-glow), cool silver when moving to light.
    const tint = toDark ? '253, 224, 71' : '148, 163, 184';

    return (
        <motion.div
            className="fixed pointer-events-none z-[200] rounded-full"
            style={{
                left: x,
                top: y,
                width: 40,
                height: 40,
                translateX: '-50%',
                translateY: '-50%',
                background: `radial-gradient(circle, rgba(${tint}, 0.35), rgba(${tint}, 0.08) 45%, transparent 70%)`,
                mixBlendMode: 'plus-lighter',
                filter: 'blur(2px)'
            }}
            initial={{ scale: 0.6, opacity: 0.9 }}
            animate={{ scale: 55, opacity: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            onAnimationComplete={onDone}
        />
    );
}
