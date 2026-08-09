'use client';

import { motion } from 'framer-motion';

export default function SectionHeading({
    label,
    title,
    description
}: {
    label: string;
    title: string;
    description?: string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4 }}
            className="mb-12 max-w-2xl"
        >
            <p className="section-label">{label}</p>
            <h2 className="section-title">{title}</h2>
            {description && (
                <p className="mt-3 text-base text-text-secondary leading-relaxed">
                    {description}
                </p>
            )}
        </motion.div>
    );
}
