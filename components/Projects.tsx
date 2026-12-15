'use client';

import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { projects } from '@/lib/data';

export default function Projects() {
    return (
        <section id="projects" className="section bg-surface-alt border-y border-border">
            <div className="container-narrow">
                <SectionHeading
                    label="Selected Work"
                    title="Quality work I've led"
                    description="A representative sample of AI, platform, and enterprise app quality work — at AccelQ since 2019, and on Uber's apps before that."
                />

                <div className="grid md:grid-cols-2 gap-4">
                    {projects.map((p, i) => (
                        <motion.article
                            key={p.title}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.35, delay: i * 0.04 }}
                            className="card card-hover p-6 flex flex-col"
                        >
                            <h3 className="text-lg md:text-xl font-semibold text-text-primary tracking-tight">
                                {p.title}
                            </h3>
                            <p className="mt-2 text-sm text-text-secondary leading-relaxed flex-1">
                                {p.description}
                            </p>

                            {p.impact && (
                                <div className="mt-4 flex items-start gap-2 text-sm bg-accent-faint border border-accent/15 rounded-md px-3 py-2">
                                    <span className="text-accent font-semibold mt-px">→</span>
                                    <span className="text-text-primary">{p.impact}</span>
                                </div>
                            )}

                            <div className="mt-4 flex flex-wrap gap-1.5">
                                {p.tech.map((t) => (
                                    <span key={t} className="tag">{t}</span>
                                ))}
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
