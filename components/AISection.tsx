'use client';

import { motion } from 'framer-motion';
import { Sparkles, Database, Workflow, Search, ClipboardList, Layers, Gauge, Monitor } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { aiCapabilities, coreQACapabilities } from '@/lib/data';

const aiIcons = [Sparkles, Workflow, Database, Search];
const coreIcons = [ClipboardList, Layers, Gauge, Monitor];

export default function AISection() {
    return (
        <section id="ai" className="section bg-surface-alt border-y border-border">
            <div className="container-narrow space-y-24">

                {/* AI Quality Engineering */}
                <div>
                    <SectionHeading
                        label="AI Quality Engineering"
                        title="Validating AI systems, not just models"
                        description="Testing AI-powered features demands a different playbook — prompts evolve, embeddings drift, retrieval quality gates whether the LLM can answer at all. Here's how I approach it end-to-end."
                    />

                    <div className="grid md:grid-cols-2 gap-4">
                        {aiCapabilities.map((cap, i) => {
                            const Icon = aiIcons[i % aiIcons.length];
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

                {/* Core QA Capabilities */}
                <div className="pt-5">
                    <SectionHeading
                        label="Core QA Capabilities"
                        title="Senior Product QA — end-to-end ownership"
                        description="Beyond AI, I cover the full QA surface of the AccelQ product — functional, API, performance, mobile, and release validation across every module that ships."
                    />

                    <div className="grid md:grid-cols-2 gap-4">
                        {coreQACapabilities.map((cap, i) => {
                            const Icon = coreIcons[i % coreIcons.length];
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
                                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-surface-alt text-text-secondary border border-border">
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

            </div>
        </section>
    );
}
