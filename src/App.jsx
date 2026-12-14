import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FloatingGallery from './components/FloatingGallery';
import StatisticsSection from './components/StatisticsSection';
import GrowBusinessSection from './components/GrowBusinessSection';
import PlatformFeatures from './components/PlatformFeatures';
import AiIntroVideosSection from './components/AiIntroVideosSection';
import AIBuilderSection from './components/AIBuilderSection';
import TrustedBusinesses from './components/TrustedBusinesses';
import MadeWithSection from './components/MadeWithSection';
import HowToBuildSection from './components/HowToBuildSection';
import FinalCtaSection from './components/FinalCtaSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <>
      <Header cartCount={0} />
      <main>
        <Hero />
        <FloatingGallery />
        <StatisticsSection />
        <GrowBusinessSection />
        <PlatformFeatures />
        <AiIntroVideosSection />
        <AIBuilderSection />
        <TrustedBusinesses />
        <MadeWithSection />
        <HowToBuildSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
