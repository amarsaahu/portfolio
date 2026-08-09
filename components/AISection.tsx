'use client';

import { motion } from 'framer-motion';
import { Sparkles, Database, Workflow, Search } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { aiCapabilities } from '@/lib/data';

const icons = [Sparkles, Workflow, Database, Search];

export default function AISection() {
    return (
        <section id="ai" className="section bg-surface-alt border-y border-border">
            <div className="container-narrow">
                <SectionHeading
                    label="AI Quality Engineering"
                    title="Validating AI systems, not just models"
                    description="Testing AI-powered features demands a different playbook — prompts evolve, embeddings drift, retrieval quality gates whether the LLM can answer at all. Here's how I approach it end-to-end."
                />

                <div className="grid md:grid-cols-2 gap-4">
                    {aiCapabilities.map((cap, i) => {
                        const Icon = icons[i % icons.length];
                        return (
                            <motion.div
                                key={cap.title}
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.35, delay: i * 0.06 }}
                                className="card card-hover p-6"
                            >
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-accent-faint text-accent">
                                        <Icon size={18} />
                                    </span>
                                    <h3 className="text-base md:text-lg font-semibold text-text-primary">
                                        {cap.title}
                                    </h3>
                                </div>
                                <p className="text-sm text-text-secondary leading-relaxed mb-4">
                                    {cap.description}
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                    {cap.stack.map((s) => (
                                        <span key={s} className="tag">{s}</span>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
