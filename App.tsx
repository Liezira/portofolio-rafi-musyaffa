import { useMemo } from 'react';
import { MotionConfig } from 'framer-motion';
import About from './components/About';
import Contact from './components/Contact';
import Cursor from './components/Cursor';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Nav from './components/Nav';
import Projects from './components/Projects';
import SignalRail from './components/SignalRail';
import Skills from './components/Skills';
import { sections } from './lib/data';
import { useActiveSection } from './hooks/useActiveSection';

export default function App() {
  const ids = useMemo(() => sections.map((s) => s.id), []);
  const active = useActiveSection(ids);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen font-sans selection:bg-signal selection:text-canvas">
        <div className="grid-field" />
        <div className="grain" />
        <Cursor />

        <Nav active={active} />
        <SignalRail active={active} />

        <main className="relative z-10">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
