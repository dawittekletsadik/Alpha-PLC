/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PillarGrid from './components/PillarGrid';
import PillarSection from './components/PillarSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import InsightsSection from './components/InsightsSection';
import OperationalTransparency from './components/OperationalTransparency';

const pillarData = {
  ix: {
    id: 'ix',
    name: 'IX Technologies',
    subtitle: 'Innovation & Tech',
    description: 'Specializing in robust infrastructure, secure cloud systems, and national-scale software solutions. IX Technologies empowers digital transformation through scalability and modern security protocols.',
    services: ['Cloud Registries', 'System Integration', 'IT Support', 'Biometric Integration', 'National Database Management'],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1600',
    color: 'bg-ix-tech',
    accent: 'text-ix-tech'
  },
  ahadu: {
    id: 'ahadu',
    name: 'Ahadu Events',
    subtitle: 'Experience & Operations',
    description: 'Transforming concepts into large-scale realities. From national summits to community festivals, Ahadu Events handles the logistics, planning, and technical production that define memorable experiences.',
    services: ['Venue Management', 'Technical Production', 'Logistics Planning', 'National Summits', 'Workshops & Festivals'],
    image: 'https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?auto=format&fit=crop&q=80&w=1600',
    color: 'bg-ahadu-gold',
    accent: 'text-ahadu-gold'
  },
  omega: {
    id: 'omega',
    name: 'Omega Advertising',
    subtitle: 'Growth & Creative',
    description: 'Elevating brand voices through data-driven digital marketing and creative content strategy. Omega Advertising navigates the modern media landscape to achieve maximum market reach.',
    services: ['Social Media Strategy', 'Content Creation', 'Market Analysis', 'TikTok & Meta Campaigns', 'Brand Identity Design'],
    image: 'https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&q=80&w=1600',
    color: 'bg-omega-accent',
    accent: 'text-omega-accent'
  },
  addiszmen: {
    id: 'addiszmen',
    name: 'AddisZmen Consultancy',
    subtitle: 'Strategy & Wisdom',
    description: 'Guiding organizations through policy, management, and operational hurdles with expert wisdom. AddisZmen provides the strategic roadmap for sustainable institutional growth.',
    services: ['Digital Policy Advisory', 'Project Management', 'Government Relations', 'Institutional Efficiency', 'Strategic Planning'],
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1600',
    color: 'bg-cons-sage',
    accent: 'text-cons-sage'
  }
};

export default function App() {
  const [activePillar, setActivePillar] = useState<string | null>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header 
        activePillar={activePillar} 
        setActivePillar={setActivePillar}
        scrollToSection={scrollToSection}
      />
      
      <Hero />
      
      <PillarGrid onPillarClick={(id) => {
        setActivePillar(id);
        scrollToSection(id);
      }} />

      <section id="about" className="py-32 px-10 bg-[#0F172A] border-y border-white/5">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-blue-500 font-bold uppercase tracking-[0.3em] mb-6 inline-block text-[10px]">Strategic Vision Statement</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-10 leading-[1.1] tracking-tight">
            Integrated Excellence: <br /><span className="italic text-blue-500">A Definitive Digital Gateway.</span>
          </h2>
          <p className="text-xl md:text-2xl text-slate-300 leading-relaxed font-light italic border-l-2 border-blue-500 pl-8 text-left py-4 mb-12">
            "To serve as the definitive digital gateway for Alpha PLC, projecting an image of institutional excellence and multi-sector integration. The platform will act as a high-performance interface that bridges the gap between our complex technological capabilities and our strategic consultancy, establishing Alpha PLC as the premier partner for national-scale digital and operational transformation."
          </p>
          <div className="flex justify-center gap-8 text-[10px] font-bold text-slate-500 uppercase tracking-widest pt-8 border-t border-white/5">
            <div>Harmonization</div>
            <div className="w-1 h-1 bg-blue-500 rounded-full mt-1.5" />
            <div>Authority</div>
            <div className="w-1 h-1 bg-blue-500 rounded-full mt-1.5" />
            <div>Transparency</div>
          </div>
        </div>
      </section>

      {/* Dynamic Pillar Sections */}
      <PillarSection {...pillarData.ix} />
      <PillarSection {...pillarData.ahadu} reverse={true} />
      <OperationalTransparency />
      <PillarSection {...pillarData.omega} />
      <PillarSection {...pillarData.addiszmen} reverse={true} />

      <InsightsSection />

      <ContactSection />
      
      <Footer />
    </div>
  );
}

