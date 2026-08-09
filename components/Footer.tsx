import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/lib/data';

export default function Footer() {
    return (
        <footer className="border-t border-border">
            <div className="container-narrow py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-text-secondary">
                <p>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
                <div className="flex items-center gap-1">
                    <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="p-2 hover:text-text-primary transition-colors"
                    >
                        <Linkedin size={16} />
                    </a>
                    <a
                        href={profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="p-2 hover:text-text-primary transition-colors"
                    >
                        <Github size={16} />
                    </a>
                    <a
                        href={`mailto:${profile.email}`}
                        aria-label="Email"
                        className="p-2 hover:text-text-primary transition-colors"
                    >
                        <Mail size={16} />
                    </a>
                </div>
            </div>
        </footer>
    );
}
