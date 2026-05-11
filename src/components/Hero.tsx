import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-alpha-slate">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-10 left-10 w-64 h-64 bg-blue-600 rounded-full blur-[120px] opacity-30"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-600 rounded-full blur-[150px] opacity-20"></div>
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2069" 
          alt="Corporate Office"
          className="w-full h-full object-cover opacity-10"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A] via-transparent to-[#0F172A]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-10 w-full">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl text-white"
        >
          <h1 className="text-6xl md:text-8xl font-bold leading-tight mb-8 tracking-tighter">
            Empowering Progress<br />
            <span className="text-blue-500 italic">Integrated Excellence</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed max-w-xl">
            Alpha PLC orchestrates a ecosystem of high-impact industries, driving digital transformation, cultural experiences, and strategic growth across the continent.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-white text-slate-900 px-8 py-3.5 rounded font-semibold hover:bg-slate-200 transition-colors shadow-2xl">
              Explore Global Vision
            </button>
            <button className="bg-transparent border border-white/20 text-white px-8 py-3.5 rounded font-semibold hover:bg-white/5 transition-colors">
              Our Impact Report
            </button>
          </div>
        </motion.div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute right-12 bottom-24 hidden lg:flex flex-col items-center gap-4 text-white/30">
        <span className="text-[10px] font-bold uppercase tracking-[0.5em] rotate-90 mb-12">ESTABLISHED 2024</span>
        <div className="w-px h-32 bg-white/20" />
      </div>
    </section>
  );
}
