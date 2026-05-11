import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 px-10 bg-[#0B1222]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-blue-500 font-bold uppercase tracking-widest mb-4 inline-block text-xs">Lead Generation Gateway</span>
            <h2 className="text-5xl font-bold mb-8 text-white tracking-tight leading-none">Initiate Your <br /><span className="italic text-blue-500">Strategic Project</span></h2>
            <p className="text-slate-400 text-lg mb-12 max-w-md font-light">
              Connect with our corporate strategy team to discuss large-scale partnerships, RFP submissions, and digital transformation inquiries.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded bg-blue-600/10 flex items-center justify-center border border-blue-500/20">
                  <Mail className="text-blue-500" size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Email Inquiries</div>
                  <div className="text-lg font-medium text-white">dawitt1324@gmail.com</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded bg-blue-600/10 flex items-center justify-center border border-blue-500/20">
                  <Phone className="text-blue-500" size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Direct Line</div>
                  <div className="text-lg font-medium text-white">+251 979 066 353 / +251 982 034 305</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-10 rounded-xl shadow-2xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-2 tracking-widest">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded focus:outline-none focus:border-blue-500/50 transition-all text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-2 tracking-widest">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded focus:outline-none focus:border-blue-500/50 transition-all text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-500 mb-2 tracking-widest">Type of Inquiry</label>
                <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded focus:outline-none focus:border-blue-500/50 transition-all text-white appearance-none">
                  <option className="bg-[#0B1222]">Request Technical Consultation (IX Tech)</option>
                  <option className="bg-[#0B1222]">Event Operations RFP (Ahadu Events)</option>
                  <option className="bg-[#0B1222]">Brand Strategy Inquiry (Omega Advertising)</option>
                  <option className="bg-[#0B1222]">Policy Advisory Consultation (AddisZmen)</option>
                  <option className="bg-[#0B1222]">General Corporate Governance</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-500 mb-2 tracking-widest">Message</label>
                <textarea 
                  rows={4} 
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded focus:outline-none focus:border-blue-500/50 transition-all text-white"
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded font-semibold transition-all flex items-center justify-center gap-2 group"
              >
                Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
