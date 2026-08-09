'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { experience } from '@/lib/data';
import clsx from 'clsx';

export default function Experience() {
    const [active, setActive] = useState(0);
    const current = experience[active];

    return (
        <section id="experience" className="section">
            <div className="container-narrow">
                <SectionHeading
                    label="Experience"
                    title="Where I've built quality practices"
                />

                <div className="grid md:grid-cols-4 gap-8 md:gap-10">
                    <div className="md:col-span-1">
                        <div className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-border">
                            {experience.map((job, i) => (
                                <button
                                    key={job.company}
                                    onClick={() => setActive(i)}
                                    className={clsx(
                                        'px-4 py-3 text-sm text-left whitespace-nowrap md:whitespace-normal transition-colors',
                                        'md:border-l-2 border-b-2 md:border-b-0 -mb-px md:mb-0 md:-ml-px',
                                        active === i
                                            ? 'text-accent border-accent font-medium'
                                            : 'text-text-secondary border-transparent hover:text-text-primary'
                                    )}
                                >
                                    {job.company}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="md:col-span-3">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.2 }}
                            >
                                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                    <h3 className="text-xl md:text-2xl font-semibold text-text-primary tracking-tight">
                                        {current.role}
                                    </h3>
                                    <p className="text-sm text-text-secondary">
                                        {current.period}
                                    </p>
                                </div>
                                <p className="text-accent font-medium mt-1">
                                    {current.company} · {current.location}
                                </p>

                                <ul className="mt-6 space-y-3">
                                    {current.highlights.map((h, i) => (
                                        <li
                                            key={i}
                                            className="flex gap-3 text-[15px] text-text-secondary leading-relaxed"
                                        >
                                            <span className="mt-2 h-1 w-1 rounded-full bg-accent flex-shrink-0" />
                                            <span>{h}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
