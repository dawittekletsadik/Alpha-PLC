import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Globe, Briefcase, Zap, Star, Users, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const pillars = [
  { id: 'ix', name: 'IX Technologies', icon: Zap },
  { id: 'ahadu', name: 'Ahadu Events', icon: Globe },
  { id: 'omega', name: 'Omega Advertising', icon: Star },
  { id: 'addiszmen', name: 'AddisZmen', icon: Briefcase },
];

interface HeaderProps {
  activePillar: string | null;
  setActivePillar: (id: string | null) => void;
  scrollToSection: (id: string) => void;
}

export default function Header({ activePillar, setActivePillar, scrollToSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showPillars, setShowPillars] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0F172A]/90 backdrop-blur-md border-b border-white/5 py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-10 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => { scrollToSection('home'); setActivePillar(null); }}
        >
          <div className="w-8 h-8 bg-blue-600 rounded-sm flex items-center justify-center text-white font-bold italic">A</div>
          <span className="text-xl font-bold tracking-tight uppercase">ALPHA PLC</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => { scrollToSection('home'); setActivePillar(null); }}
            className={`text-sm font-medium hover:text-white transition-colors ${scrolled ? 'text-blue-500' : 'text-blue-400'}`}
          >
            Home
          </button>
          
          <div className="relative group">
            <button 
              onMouseEnter={() => setShowPillars(true)}
              className="flex items-center gap-1 text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              Our Pillars <ChevronDown size={14} />
            </button>
            <AnimatePresence>
              {showPillars && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  onMouseLeave={() => setShowPillars(false)}
                  className="absolute top-full left-0 mt-2 w-56 bg-[#1e293b] rounded-xl shadow-2xl border border-white/10 overflow-hidden py-2"
                >
                  {pillars.map((pillar) => (
                    <button
                      key={pillar.id}
                      onClick={() => {
                        setActivePillar(pillar.id);
                        scrollToSection(pillar.id);
                        setShowPillars(false);
                      }}
                      className="w-full text-left px-4 py-3 text-sm text-slate-300 hover:bg-white/5 flex items-center gap-3 transition-colors"
                    >
                      <pillar.icon size={18} className="text-blue-500" />
                      {pillar.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button 
            onClick={() => scrollToSection('about')}
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            About Us
          </button>
          <button 
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            Sustainability
          </button>
          <button 
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            Careers
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="bg-blue-600/20 text-blue-400 px-6 py-2 rounded-full border border-blue-500/30 hover:bg-blue-600 hover:text-white transition-all text-sm font-semibold"
          >
            Contact Us
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-400" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0F172A] border-t border-white/5 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              <button 
                onClick={() => { scrollToSection('home'); setActivePillar(null); setIsOpen(false); }}
                className="text-left text-lg font-medium text-slate-100"
              >
                Home
              </button>
              <div className="flex flex-col gap-2 pl-4 border-l border-blue-500">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Our Pillars</span>
                {pillars.map((pillar) => (
                  <button
                    key={pillar.id}
                    onClick={() => { setActivePillar(pillar.id); scrollToSection(pillar.id); setIsOpen(false); }}
                    className="text-left text-slate-400 py-1"
                  >
                    {pillar.name}
                  </button>
                ))}
              </div>
              <button className="text-left text-lg font-medium text-slate-100">About Us</button>
              <button 
                onClick={() => { scrollToSection('contact'); setIsOpen(false); }}
                className="bg-blue-600 text-white p-4 rounded-xl font-bold text-center"
              >
                Contact Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
