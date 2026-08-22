'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const coreQA = [
    'Functional & Regression Testing',
    'API & Integration Testing',
    'Performance & Load Testing',
    'Cross-browser & Mobile Automation',
    'Test Architecture & Framework Design',
    'Release Readiness & QA Gates',
    'Defect Management & RCA',
    'Shift-left & Agile QE',
];

const aiQA = [
    'LLM Gateway Testing',
    'Converse (Autopilot)',
    'Semantic Services & Qdrant',
    'RAG Pipeline Validation',
    'LLM Evaluation',
    'Prompt Regression',
    'AI Ingestion & Embedding Quality',
    'AI Workflow Testing',
];

export default function About() {
    return (
        <section id="about" className="section bg-surface-alt border-y border-border">
            <div className="container-narrow">
                <SectionHeading label="A Little About Me" title="Quality Engineering at Scale" />

                <div className="grid md:grid-cols-5 gap-10 md:gap-14 items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                        className="md:col-span-3 space-y-4 text-text-secondary text-[15px] md:text-base leading-relaxed"
                    >
                        <p>
                            I'm the core product QA at{' '}
                            <span className="text-text-primary font-medium">AccelQ</span> — every
                            feature that goes into the AccelQ product, I own its quality. Not a
                            slice of it, not a single team's work — the entire product.
                        </p>
                        <p>
                            That covers the full breadth of what AccelQ ships: the codeless
                            automation engine, test design and execution, CI/CD integrations,
                            distribution agents, authentication — and the newer AI/Autopilot layer
                            including LLM Gateway, Converse, Semantic Services, and RAG pipelines.
                        </p>
                        <p>
                            With 9+ years in enterprise SaaS quality, I lead a team of{' '}
                            <span className="text-text-primary font-medium">9 QE engineers across
                            13 modules</span> and care deeply about testable systems, meaningful
                            defect signals, and shipping every feature with the same rigor.
                        </p>
                        <p>
                            I drive quality across the product lifecycle — from test strategy and
                            automation to functional, API, integration, performance, data, AI, and
                            production-readiness validation.
                        </p>

                        <div className="pt-4">
                            <p className="text-xs font-semibold uppercase tracking-widest text-text-secondary mb-3">
                                AI · Autopilot Quality
                            </p>
                            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                                {aiQA.map((f) => (
                                    <div key={f} className="flex items-center gap-2">
                                        <span className="h-1 w-1 rounded-full bg-accent flex-shrink-0" />
                                        <span>{f}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="md:col-span-2"
                    >
                        <div className="relative w-full max-w-[320px] mx-auto md:mx-0 md:ml-auto aspect-[3/4] rounded-xl overflow-hidden border border-border bg-surface-alt shadow-sm">
                            <Image
                                src="/profile.png"
                                alt="Amarnath Sathani"
                                fill
                                priority
                                sizes="320px"
                                className="object-contain"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
