'use client';

import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { skills } from '@/lib/data';

export default function Skills() {
    return (
        <section id="skills" className="section">
            <div className="container-narrow">
                <SectionHeading
                    label="Technical Expertise"
                    title="Tools and practices I work with"
                />

                <div className="grid md:grid-cols-2 gap-6">
                    {skills.map((group, i) => (
                        <motion.div
                            key={group.category}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.35, delay: i * 0.04 }}
                            className="card p-6"
                        >
                            <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">
                                {group.category}
                            </h3>
                            <div className="flex flex-wrap gap-1.5">
                                {group.items.map((item) => (
                                    <span key={item} className="tag">{item}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
