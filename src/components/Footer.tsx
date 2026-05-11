export default function Footer() {
  return (
    <footer className="bg-[#0B1222] pt-24 pb-12 px-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Trust Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-24 opacity-30 grayscale gap-8">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-500">Strategic Partners</span>
          <div className="flex flex-wrap justify-center gap-12 font-black text-lg">
            <div>GOV.NET</div>
            <div>FINANCE HUB</div>
            <div>TELECOM-AFRIKA</div>
            <div>SUMMIT LOGISTICS</div>
            <div>CLOUD-BASE</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20 border-b border-white/5 pb-20">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded-sm flex items-center justify-center text-white font-bold italic">A</div>
              <span className="text-xl font-bold tracking-tight text-white uppercase">ALPHA PLC</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Empowering progress through integrated excellence across African tech, media, and strategy.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-100 mb-6 uppercase tracking-widest text-[10px]">Navigation</h4>
            <ul className="space-y-4 text-xs text-slate-500 font-bold uppercase tracking-wider">
              <li><a href="#" className="hover:text-blue-500 transition-colors">Home Gateway</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Our Vision</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Career Portal</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-100 mb-6 uppercase tracking-widest text-[10px]">Our Pillars</h4>
            <ul className="space-y-4 text-xs text-slate-500 font-bold uppercase tracking-wider">
              <li><a href="#" className="hover:text-blue-500 transition-colors">IX Technologies</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Ahadu Events</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Omega Advertising</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">AddisZmen</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-100 mb-6 uppercase tracking-widest text-[10px]">Office</h4>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest leading-relaxed">
              Alpha Tower, Suite 400<br />
              Walia Business Dist.<br />
              Addis Ababa, ET
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em]">
            © 2026 ALPHA PLC. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Legacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
