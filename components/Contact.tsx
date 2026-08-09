'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';
import { profile } from '@/lib/data';

export default function Contact() {
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus('sending');
        const form = new FormData(e.currentTarget);
        const subject = encodeURIComponent(`Portfolio: ${form.get('name')}`);
        const body = encodeURIComponent(
            `From: ${form.get('name')} <${form.get('email')}>\n\n${form.get('message')}`
        );
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
        setStatus('sent');
    }

    return (
        <section id="contact" className="section">
            <div className="container-narrow">
                <div className="max-w-2xl mx-auto text-center">
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="section-label"
                    >
                        Get in Touch
                    </motion.p>

                    <motion.h2
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="section-title"
                    >
                        Let's build quality into what's next
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-4 text-text-secondary leading-relaxed"
                    >
                        I'm open to conversations about AI Quality Engineering, Senior SDET, and
                        Quality Engineering Lead roles at product companies working on AI-powered
                        software.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-8 flex flex-wrap items-center justify-center gap-3"
                    >
                        <a href={`mailto:${profile.email}`} className="btn-primary">
                            <Mail size={16} /> Email me
                        </a>
                        <a
                            href={profile.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary"
                        >
                            <Linkedin size={16} /> LinkedIn
                        </a>
                        <a
                            href={profile.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary"
                        >
                            <Github size={16} /> GitHub
                        </a>
                    </motion.div>

                    <motion.form
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        onSubmit={handleSubmit}
                        className="card mt-10 p-6 md:p-8 space-y-4 text-left"
                    >
                        <div className="grid md:grid-cols-2 gap-4">
                            <label className="block">
                                <span className="text-sm font-medium text-text-primary">Name</span>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="mt-1.5 w-full bg-surface border border-border rounded-md px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                />
                            </label>
                            <label className="block">
                                <span className="text-sm font-medium text-text-primary">Email</span>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className="mt-1.5 w-full bg-surface border border-border rounded-md px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition"
                                />
                            </label>
                        </div>
                        <label className="block">
                            <span className="text-sm font-medium text-text-primary">Message</span>
                            <textarea
                                name="message"
                                rows={5}
                                required
                                className="mt-1.5 w-full bg-surface border border-border rounded-md px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition resize-none"
                            />
                        </label>
                        <button
                            type="submit"
                            disabled={status === 'sending'}
                            className="btn-primary w-full justify-center disabled:opacity-60"
                        >
                            {status === 'sending' ? 'Sending…' : 'Send message'}
                        </button>
                    </motion.form>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-text-secondary"
                    >
                        <a
                            href={`mailto:${profile.email}`}
                            className="inline-flex items-center gap-2 hover:text-text-primary transition-colors"
                        >
                            <Mail size={14} /> {profile.email}
                        </a>
                        <a
                            href={`tel:${profile.phone.replace(/\s/g, '')}`}
                            className="inline-flex items-center gap-2 hover:text-text-primary transition-colors"
                        >
                            <Phone size={14} /> {profile.phone}
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
