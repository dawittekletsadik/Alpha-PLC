import { motion } from 'motion/react';
import { Zap, Globe, Star, Briefcase, ArrowUpRight } from 'lucide-react';

const pillars = [
  {
    id: 'ix',
    name: 'IX Technologies',
    subtitle: 'Innovation & Tech',
    description: 'Infrastructure, Cloud Systems, and Biometric Integration for national scale databases.',
    icon: Zap,
    accentClass: 'text-blue-500',
    hoverBorder: 'hover:border-blue-500',
    bgIcon: 'bg-blue-500/20'
  },
  {
    id: 'ahadu',
    name: 'Ahadu Events',
    subtitle: 'Experience & Operations',
    description: 'Logistics and large-scale production for national summits and cultural festivals.',
    icon: Globe,
    accentClass: 'text-amber-500',
    hoverBorder: 'hover:border-amber-500',
    bgIcon: 'bg-amber-500/20'
  },
  {
    id: 'omega',
    name: 'Omega Advertising',
    subtitle: 'Growth & Creative',
    description: 'Digital content strategy and data-driven marketing across Telegram and TikTok.',
    icon: Star,
    accentClass: 'text-pink-500',
    hoverBorder: 'hover:border-pink-500',
    bgIcon: 'bg-pink-500/20'
  },
  {
    id: 'addiszmen',
    name: 'AddisZmen',
    subtitle: 'Strategy & Wisdom',
    description: 'Management strategy, digital policy, and government relations expertise.',
    icon: Briefcase,
    accentClass: 'text-emerald-500',
    hoverBorder: 'hover:border-emerald-500',
    bgIcon: 'bg-emerald-500/20'
  }
];

interface PillarGridProps {
  onPillarClick: (id: string) => void;
}

export default function PillarGrid({ onPillarClick }: PillarGridProps) {
  return (
    <section className="py-24 px-10 bg-[#0F172A] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              onClick={() => onPillarClick(pillar.id)}
              className={`glass-panel p-8 rounded-xl cursor-pointer group transition-all duration-300 transform hover:-translate-y-1 ${pillar.hoverBorder}`}
            >
              <div className={`w-12 h-12 rounded ${pillar.bgIcon} flex items-center justify-center mb-6`}>
                <pillar.icon size={28} className={pillar.accentClass} />
              </div>
              
              <h3 className="text-xl font-semibold mb-3 group-hover:text-white transition-colors">{pillar.name}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                {pillar.description}
              </p>

              <div className="mt-auto">
                <span className={`text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 ${pillar.accentClass}`}>
                  Visit Pillar <ArrowUpRight size={14} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
