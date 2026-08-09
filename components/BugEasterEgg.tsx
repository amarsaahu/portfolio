'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Phase = 'idle' | 'scurrying' | 'caught';

const BUG_SIZE = 72;

function LadyBug() {
    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src="/ladybug.jpg"
            alt=""
            width={BUG_SIZE}
            height={BUG_SIZE}
            style={{ display: 'block', userSelect: 'none' }}
            draggable={false}
        />
    );
}

/**
 * Short synthesized "capture" sound — a soft click followed by a two-note ascending chime.
 * No audio-file dependency; runs from a user gesture so autoplay policies allow it.
 */
function playCaptureSound() {
    try {
        const AudioCtor =
            (window.AudioContext as typeof AudioContext) ||
            ((window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext);
        if (!AudioCtor) return;
        const ctx = new AudioCtor();
        const now = ctx.currentTime;

        const beep = (freq: number, start: number, dur: number, peak: number, type: OscillatorType = 'sine') => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, now + start);
            gain.gain.setValueAtTime(0.0001, now + start);
            gain.gain.exponentialRampToValueAtTime(peak, now + start + 0.008);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + start);
            osc.stop(now + start + dur + 0.02);
        };

        // click
        beep(1400, 0, 0.04, 0.15, 'square');
        // two-note ascending chime (E5 -> B5)
        beep(659.25, 0.06, 0.28, 0.18, 'sine');
        beep(987.77, 0.16, 0.35, 0.14, 'sine');

        // Close context shortly after the sound finishes to free resources
        setTimeout(() => ctx.close().catch(() => {}), 700);
    } catch {
        // silently ignore
    }
}

function getOrCreateVisitorId(): string {
    try {
        const KEY = 'visitor-id';
        let id = localStorage.getItem(KEY);
        if (!id) {
            id = 'v_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
            localStorage.setItem(KEY, id);
        }
        return id;
    } catch {
        return 'anon';
    }
}

function collectVisitorInfo(ticketId: string) {
    return {
        ticketId,
        clickedAt: new Date().toISOString(),
        visitorId: getOrCreateVisitorId(),
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        languages: navigator.languages,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        viewport: { width: window.innerWidth, height: window.innerHeight },
        screen: {
            width: window.screen.width,
            height: window.screen.height,
            dpr: window.devicePixelRatio
        },
        referrer: document.referrer || null,
        url: window.location.href,
        theme: document.documentElement.getAttribute('data-theme')
    };
}

async function reportCatch(ticketId: string) {
    try {
        const info = collectVisitorInfo(ticketId);
        await fetch('/api/bug-log', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(info),
            keepalive: true
        });
    } catch {
        // no-op
    }
}

export default function BugEasterEgg() {
    const [phase, setPhase] = useState<Phase>('idle');
    const [origin, setOrigin] = useState({ x: 0, y: 0 });
    const [ticketId, setTicketId] = useState('');

    useEffect(() => {
        const trigger = (e: MouseEvent) => {
            setOrigin({ x: e.clientX, y: e.clientY });
            const rand = Math.floor(1000 + Math.random() * 9000);
            setTicketId(`BUG-${new Date().getFullYear()}-${rand}`);
            setPhase('scurrying');
        };
        window.addEventListener('click', trigger, { once: true });
        return () => window.removeEventListener('click', trigger);
    }, []);

    // Build a zigzag path from origin across the viewport
    const w = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const h = typeof window !== 'undefined' ? window.innerHeight : 800;
    const xs = [origin.x, origin.x + 120, origin.x - 80, w - 100, w - 200, w / 2];
    const ys = [origin.y, origin.y - 60, origin.y + 40, h - 200, h - 100, h / 2];
    const rotates = [0, 25, -20, 45, -30, 10];

    return (
        <>
            <AnimatePresence>
                {phase === 'scurrying' && (
                    <motion.div
                        key="bug"
                        initial={{ x: origin.x - 36, y: origin.y - 36, opacity: 0, scale: 0.4 }}
                        animate={{
                            x: xs.map((x) => x - 36),
                            y: ys.map((y) => y - 36),
                            rotate: rotates,
                            opacity: 1,
                            scale: 1
                        }}
                        transition={{ duration: 3.5, ease: 'easeInOut', times: [0, 0.2, 0.4, 0.6, 0.8, 1] }}
                        onAnimationComplete={() => {
                            playCaptureSound();
                            reportCatch(ticketId);
                            setPhase('caught');
                        }}
                        style={{ position: 'fixed', top: 0, left: 0, zIndex: 100, pointerEvents: 'none' }}
                    >
                        <LadyBug />
                    </motion.div>
                )}

                {phase === 'caught' && (
                    <motion.div
                        key="caught"
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                        onAnimationComplete={() => {
                            setTimeout(() => setPhase('idle'), 4500);
                        }}
                        className="fixed bottom-6 right-6 z-50 pointer-events-auto"
                    >
                        <div className="bg-surface px-4 py-3 min-w-[280px] rounded-lg border border-border shadow-md">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-accent-faint flex items-center justify-center flex-shrink-0 text-accent">
                                    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                                        <path
                                            d="M4 10 L8 14 L16 6"
                                            stroke="currentColor"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-mono text-xs text-accent">{ticketId}</p>
                                    <p className="text-sm text-text-primary font-medium">
                                        Caught. Assigned to QE.
                                    </p>
                                    <p className="text-xs text-text-secondary mt-0.5">
                                        Status: <span className="text-accent font-medium">Verified · Closed</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
