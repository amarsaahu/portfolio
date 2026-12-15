'use client';

import { motion } from 'framer-motion';
import { ArrowRight, FileText, Github, Linkedin } from 'lucide-react';
import { profile, heroStats } from '@/lib/data';

const stats = heroStats;

export default function Hero() {
    return (
        <section id="home" className="pt-32 md:pt-40 pb-16 md:pb-24">
            <div className="container-narrow">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-3xl"
                >
                    <p className="section-label">Quality Engineering · AI Systems · SaaS</p>

                    <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-semibold text-text-primary tracking-tight leading-[1.1]">
                        {profile.name}
                    </h1>

                    <p className="mt-4 text-xl md:text-2xl font-medium text-accent leading-snug">
                        Quality Assurance Lead
                    </p>
                    <p className="mt-2 text-lg md:text-xl text-text-secondary leading-snug">
                        Leading product quality for enterprise SaaS and AI-powered features.
                    </p>

                    <p className="mt-6 text-base md:text-lg text-text-secondary leading-relaxed max-w-2xl">
                        Currently leading a team of{' '}
                        <span className="text-text-primary font-medium">9 QE engineers across 13 product modules</span>{' '}
                        at <span className="text-text-primary font-medium">AccelQ</span> — owning test
                        strategy and release sign-off across the core platform, enterprise app automation,
                        and the Autopilot AI stack.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <a href="#projects" className="btn-primary">
                            View my work <ArrowRight size={16} />
                        </a>
                        <a href="/resume" className="btn-secondary">
                            <FileText size={16} /> View resume
                        </a>
                        <div className="flex items-center gap-1 ml-1">
                            <a
                                href={profile.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="btn-ghost p-2"
                            >
                                <Linkedin size={18} />
                            </a>
                            <a
                                href={profile.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="btn-ghost p-2"
                            >
                                <Github size={18} />
                            </a>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden border border-border"
                >
                    {stats.map((stat) => (
                        <div key={stat.label} className="bg-surface p-5 md:p-6">
                            <div className="text-2xl md:text-3xl font-semibold text-text-primary tracking-tight">
                                {stat.value}
                            </div>
                            <div className="mt-1 text-xs md:text-sm text-text-secondary">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
