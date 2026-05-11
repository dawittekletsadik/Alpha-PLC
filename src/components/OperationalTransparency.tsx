import { motion } from 'motion/react';
import { Database, Truck, Megaphone, ShieldCheck } from 'lucide-react';

const highlights = [
  {
    value: '10M+',
    label: 'Digital Identities Managed',
    description: 'Securing national-scale biometric databases through IX Technologies.',
    icon: Database
  },
  {
    value: '500+',
    label: 'Large Scale Operations',
    description: 'Seamless logistics for national summits and community festivals via Ahadu Events.',
    icon: Truck
  },
  {
    value: '25M+',
    label: 'Campaign Reach',
    description: 'Data-driven content strategy across Telegram and TikTok with Omega.',
    icon: Megaphone
  },
  {
    value: '100+',
    label: 'Policy Frameworks',
    description: 'Strategic advisory for public and private institutions via AddisZmen.',
    icon: ShieldCheck
  }
];

export default function OperationalTransparency() {
  return (
    <section className="py-32 px-10 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-blue-500 font-bold uppercase tracking-[0.3em] mb-4 inline-block text-[10px]">Operational Transparency</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Performance & <span className="italic">Scalability</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {highlights.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded mb-8 bg-blue-600/10 border border-blue-500/20">
                <item.icon size={32} className="text-blue-500" />
              </div>
              <div className="text-5xl font-black text-white mb-2 italic tracking-tighter">{item.value}</div>
              <div className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-4">{item.label}</div>
              <p className="text-sm text-slate-500 leading-relaxed max-w-[200px] mx-auto">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
