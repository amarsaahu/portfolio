'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const focusAreas = [
    'AI / GenAI Testing',
    'RAG Validation',
    'LLM Evaluation',
    'Vector Databases (Qdrant)',
    'API & Contract Testing',
    'CI/CD Quality Gates',
    'Release Engineering',
    'QE Leadership'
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
                            I've spent the last nine-plus years shaping quality engineering
                            practices for enterprise SaaS — most of it deep in the guts of test
                            architecture, API automation, and release engineering.
                        </p>
                        <p>
                            At <span className="text-text-primary font-medium">AccelQ</span>, I
                            lead quality engineering for our AI-powered codeless automation
                            platform. That includes owning the strategy for RAG evaluation, LLM
                            output validation, Qdrant vector search testing, and prompt regression
                            — plus the traditional QE surface: cross-browser, contract testing,
                            performance, and CI/CD gates.
                        </p>
                        <p>
                            I care about testable systems, high-signal defect data, and shipping AI
                            features with the same rigor as any other tier-1 product.
                        </p>

                        <div className="pt-4">
                            <p className="text-sm font-medium text-text-primary mb-3">
                                Focus areas
                            </p>
                            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                                {focusAreas.map((f) => (
                                    <div key={f} className="flex items-center gap-2">
                                        <span className="h-1 w-1 rounded-full bg-accent" />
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
