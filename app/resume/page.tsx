import type { Metadata } from 'next';
import { profile, experience, skills, achievements, coreCompetencies, education, languages, interests } from '@/lib/data';
import PrintButton from './PrintButton';

export const metadata: Metadata = {
    title: 'Resume | Amarnath Sathani',
    description: 'Resume of Amarnath Sathani, AI Quality Engineering Lead.'
};

export default function ResumePage() {
    return (
        <div className="resume-root">
            <div className="resume-toolbar no-print">
                <a href="/" className="toolbar-link">← Back to site</a>
                <PrintButton />
            </div>

            <article className="resume-sheet">
                <header className="resume-header">
                    <h1>{profile.name}</h1>
                    <p className="resume-title">
                        Quality Assurance Lead &nbsp;·&nbsp; AI Quality Engineer &nbsp;·&nbsp; Senior SDET
                    </p>
                    <p className="resume-contact">
                        <a href={`mailto:${profile.email}`}>{profile.email}</a>
                        <span className="sep">·</span>
                        <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
                        <span className="sep">·</span>
                        <span>{profile.location}</span>
                        <span className="sep">·</span>
                        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                        <span className="sep">·</span>
                        <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                    </p>
                </header>

                <div className="resume-body">
                    <main className="resume-main">
                        <section>
                            <h2>Summary</h2>
                            <p>
                                Quality Assurance Lead with 9+ years of experience shaping quality
                                engineering for enterprise SaaS. I lead validation of AI-powered
                                product capabilities — RAG pipelines, LLM output quality, Qdrant
                                vector search, and prompt regression — alongside deep work in
                                API automation, CI/CD quality gates, cross-platform testing, and
                                release engineering. Recent focus: making AI features
                                production-ready with the same rigor as any other tier-1 system.
                            </p>
                        </section>

                        <section>
                            <h2>Core Competencies</h2>
                            <ul className="competencies">
                                {coreCompetencies.map((c) => (
                                    <li key={c}>{c}</li>
                                ))}
                            </ul>
                        </section>

                        <section>
                            <h2>Experience</h2>
                            {experience.map((job) => (
                                <div key={job.company} className="job">
                                    <div className="job-head">
                                        <div>
                                            <h3>{job.role}</h3>
                                            <p className="company">{job.company}</p>
                                        </div>
                                        <div className="job-meta">
                                            <p>{job.period}</p>
                                            <p>{job.location}</p>
                                        </div>
                                    </div>
                                    <ul>
                                        {job.highlights.map((h, i) => (
                                            <li key={i}>{h}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </section>

                        <section>
                            <h2>Selected Achievements</h2>
                            <ul>
                                {achievements.map((a, i) => (
                                    <li key={i}>{a}</li>
                                ))}
                            </ul>
                        </section>
                    </main>

                    <aside className="resume-aside">
                        <section>
                            <h2>Skills</h2>
                            {skills.map((group) => (
                                <div key={group.category} className="skill-group">
                                    <h4>{group.category}</h4>
                                    <p>{group.items.join(' · ')}</p>
                                </div>
                            ))}
                        </section>

                        <section>
                            <h2>Education</h2>
                            {education.map((e) => (
                                <div key={e.degree} className="edu">
                                    <h4>{e.degree}</h4>
                                    <p>{e.institution}</p>
                                    <p className="muted">
                                        {e.period} &nbsp;·&nbsp; {e.location}
                                        <br />
                                        {e.detail}
                                    </p>
                                </div>
                            ))}
                        </section>

                        <section>
                            <h2>Languages</h2>
                            {languages.map((l) => (
                                <div key={l.name} className="lang">
                                    <span className="lang-name">{l.name}</span>
                                    <span className="muted"> — {l.level}</span>
                                </div>
                            ))}
                        </section>

                        <section>
                            <h2>Interests</h2>
                            <p>{interests.join(' · ')}</p>
                        </section>
                    </aside>
                </div>
            </article>
        </div>
    );
}
