import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import Background from '@/components/Background';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Timeline from '@/components/sections/Timeline';
import Projects from '@/components/sections/Projects';
import Achievements from '@/components/sections/Achievements';
import Certificates from '@/components/sections/Certificates';
import GitHub from '@/components/sections/GitHub';
import Contact from '@/components/sections/Contact';

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink-800 text-ink-600">
      <Background />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Timeline />
        <Projects />
        <Achievements />
        <Certificates />
        <GitHub />
        <Contact />
        <Footer />
      </main>

      <BackToTop />
    </div>
  );
}
