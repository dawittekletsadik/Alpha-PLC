import { motion } from 'motion/react';
import { BookOpen, FileText, BarChart3, ArrowRight } from 'lucide-react';

const insights = [
  {
    title: 'Digital Policy Frameworks 2026',
    category: 'AddisZmen Consultancy',
    description: 'A comprehensive white paper on navigating national-scale digital transformation and governance.',
    icon: BookOpen,
    color: 'text-emerald-500'
  },
  {
    title: 'Scalable Biometric Integration',
    category: 'IX Technologies',
    description: 'A technical case study on implementing high-security biometric systems for national databases.',
    icon: FileText,
    color: 'text-blue-500'
  },
  {
    title: 'Market Trends: East African Media',
    category: 'Omega Advertising',
    description: 'Data-driven analysis of consumer behavior across Telegram and emerging creative platforms.',
    icon: BarChart3,
    color: 'text-pink-500'
  }
];

export default function InsightsSection() {
  return (
    <section id="insights" className="py-32 px-10 bg-[#0B1222] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-blue-500 font-bold uppercase tracking-[0.3em] mb-4 inline-block text-[10px]">Thought Leadership</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-none tracking-tight">
              Insights & <span className="italic">Authority</span>
            </h2>
            <p className="text-slate-400 text-lg font-light">
              Showcasing our intellectual capital and technical prowess through detailed case studies and white papers.
            </p>
          </div>
          <button className="text-white text-xs font-bold uppercase tracking-widest border-b border-blue-500 pb-1 flex items-center gap-2 hover:text-blue-500 transition-colors">
            View Research Library <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {insights.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-panel p-8 rounded-xl border border-white/5 hover:border-white/20 transition-all group"
            >
              <div className="mb-6">
                <item.icon size={32} className={`${item.color} mb-4`} />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{item.category}</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-500 transition-colors">{item.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-8">
                {item.description}
              </p>
              <button className="text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all">
                Download PDF <ArrowRight size={12} className="text-blue-500" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
