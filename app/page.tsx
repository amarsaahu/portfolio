import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import AISection from '@/components/AISection';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import BugEasterEgg from '@/components/BugEasterEgg';

export default function Home() {
    return (
        <>
            <BugEasterEgg />
            <Navbar />
            <main>
                <Hero />
                <About />
                <Experience />
                <AISection />
                <Skills />
                <Projects />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
