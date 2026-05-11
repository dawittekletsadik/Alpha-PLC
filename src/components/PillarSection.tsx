import { motion } from 'motion/react';
import { CheckCircle2, ChevronRight } from 'lucide-react';

interface PillarSectionProps {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  services: string[];
  image: string;
  color: string;
  reverse?: boolean;
}

export default function PillarSection({ 
  id, name, subtitle, description, services, image, color, reverse = false 
}: PillarSectionProps) {
  return (
    <section id={id} className={`py-32 px-10 overflow-hidden ${reverse ? 'bg-[#0B1222]' : 'bg-[#0F172A]'}`}>
      <div className={`max-w-7xl mx-auto flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-20 items-center`}>
        {/* Visual Block */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-full lg:w-1/2 relative"
        >
          <div className={`absolute inset-0 ${color} opacity-10 rounded-3xl blur-[100px]`} />
          <div className="aspect-video rounded-xl overflow-hidden glass-panel relative z-10 border border-white/5">
            <img 
              src={image} 
              alt={name} 
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        {/* Content Block */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full lg:w-1/2"
        >
          <span className={`text-[10px] font-bold uppercase tracking-widest mb-6 inline-block px-4 py-1.5 rounded-full border border-white/10 glass-panel text-white/80`}>
            {subtitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-none tracking-tight">
            {name}
          </h2>
          <p className="text-lg text-slate-400 mb-10 leading-relaxed font-light">
            {description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 mb-10">
            {services.map((service, idx) => (
              <div key={idx} className="flex items-center gap-3 text-slate-300 text-sm">
                <div className={`w-1.5 h-1.5 rounded-full ${color}`} />
                {service}
              </div>
            ))}
          </div>

          <button className="px-10 py-3.5 bg-blue-600 text-white rounded font-semibold hover:bg-blue-500 transition-all flex items-center gap-2 group">
            {id === 'ix' ? 'Request Tech Consultation' : 
             id === 'ahadu' ? 'Submit Event RFP' : 
             id === 'omega' ? 'Inquire for Strategy' : 
             'Consult With AddisZmen'}
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
