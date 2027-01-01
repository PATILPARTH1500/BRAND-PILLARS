import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Journey } from './components/Journey';
import { Industries } from './components/Industries';
import { Services } from './components/Services';
import { CaseStudies } from './components/CaseStudies';
import { OnePartner } from './components/OnePartner';
import { Pricing } from './components/Pricing';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bp-white text-bp-black">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-bp-coral focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-bp-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <Journey />
          <Industries />
          <Services onSelectService={setSelectedService} />
          <CaseStudies onEnquire={setSelectedService} />
          <OnePartner />
          <Pricing />
          <Contact preselectedService={selectedService} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
