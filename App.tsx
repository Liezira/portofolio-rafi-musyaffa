import { useMemo } from 'react';
import { MotionConfig } from 'framer-motion';
import { ReactLenis } from 'lenis/react';
import About from './About';
import Contact from './Contact';
import CoreFeatures from './CoreFeatures';
import Cursor from './Cursor';
import Experience from './Experience';
import Footer from './Footer';
import Hero from './Hero';
import Nav from './Nav';
import Projects from './Projects';
import ScrollAurora from './ScrollAurora';
import ScrollInterlude from './ScrollInterlude';
import ScrollProgressBar from './ScrollProgressBar';
import SignalRail from './SignalRail';
import Skills from './Skills';
import { TextScrollAnimation } from './components/ui/text-scroll-animation';
import { sections } from './data';
import { useActiveSection } from './useActiveSection';

export default function App() {
  const ids = useMemo(() => sections.map((s) => s.id), []);
  const active = useActiveSection(ids);

  return (
    <ReactLenis root options={{ anchors: { offset: -88, duration: 1.2 } }}>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen font-sans selection:bg-signal selection:text-canvas">
          <ScrollAurora />
          <div className="grid-field" />
          <div className="grain" />
          <Cursor />

          <ScrollProgressBar />
          <Nav active={active} />
          <SignalRail active={active} />

          <main className="relative z-10">
            <Hero />
            <About />
            <Experience />
            <Projects />
            <CoreFeatures />
            <TextScrollAnimation />
            <Skills />
            <ScrollInterlude />
            <Contact />
          </main>

          <div className="relative z-10">
            <Footer />
          </div>
        </div>
      </MotionConfig>
    </ReactLenis>
  );
}
