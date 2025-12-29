import Header from '../components/Header';
import Hero from '../components/Hero';
import WhatWeDo from '../components/WhatWeDo';
import WhoItsFor from '../components/WhoItsFor';
import HowItWorks from '../components/HowItWorks';
import Pricing from '../components/Pricing';
import USP from '../components/USP';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import StickyConsultation from '../components/StickyConsultation';

export default function Home() {
  return (
    <div className="min-h-screen bg-black overflow-x-hidden">
      <Header />
      <Hero />
      <WhatWeDo />
      <WhoItsFor />
      <HowItWorks />
      <Pricing />
      <USP />
      <FinalCTA />
      <Footer />
      <StickyConsultation />
    </div>
  );
}
