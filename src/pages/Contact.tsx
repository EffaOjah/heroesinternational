import TopNav from '../components/TopNav';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import Reveal from '../components/Reveal';

export default function Contact() {
  return (
    <PageTransition>
      <div className="bg-white min-h-screen">
        <TopNav />
        <main>
          <Reveal delay={0.1}>
            <div className="pt-32 pb-16 md:pt-48 md:pb-24 bg-[#016400] text-center text-white px-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4">Contact Us</h1>
              <p className="text-lg text-green-50/80 max-w-2xl mx-auto font-serif italic">
                "Virtue in Academics" — Reach out to us for enquiries and admissions.
              </p>
            </div>
          </Reveal>

          <section className="py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              
              <Reveal delay={0.2} direction="left">
                <div className="bg-zinc-50 p-8 md:p-12 rounded-sm shadow-sm border border-zinc-100">
                  <h2 className="text-2xl font-bold text-[#014d00] mb-8 uppercase tracking-wider">Send us a Message</h2>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-[#014d00] mb-2 uppercase tracking-wide">First Name</label>
                        <input 
                          type="text" 
                          className="w-full px-4 py-3 border border-zinc-200 rounded-sm focus:outline-none focus:border-amber-400 transition-colors"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-[#014d00] mb-2 uppercase tracking-wide">Last Name</label>
                        <input 
                          type="text" 
                          className="w-full px-4 py-3 border border-zinc-200 rounded-sm focus:outline-none focus:border-amber-400 transition-colors"
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-[#014d00] mb-2 uppercase tracking-wide">Email Address</label>
                      <input 
                        type="email" 
                        className="w-full px-4 py-3 border border-zinc-200 rounded-sm focus:outline-none focus:border-amber-400 transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-[#014d00] mb-2 uppercase tracking-wide">Phone Number</label>
                      <input 
                        type="tel" 
                        className="w-full px-4 py-3 border border-zinc-200 rounded-sm focus:outline-none focus:border-amber-400 transition-colors"
                        placeholder="+234 000 000 0000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-[#014d00] mb-2 uppercase tracking-wide">Message</label>
                      <textarea 
                        rows={4}
                        className="w-full px-4 py-3 border border-zinc-200 rounded-sm focus:outline-none focus:border-amber-400 transition-colors"
                        placeholder="How can we help you?"
                      ></textarea>
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-amber-400 text-[#014d00] py-4 font-black uppercase tracking-widest hover:bg-[#016400] hover:text-white transition-all shadow-lg"
                    >
                      Submit Enquiry
                    </button>
                  </form>
                </div>
              </Reveal>

              <Reveal delay={0.3} direction="right">
                <div className="space-y-12">
                  <div className="space-y-8">
                    <h2 className="text-2xl font-bold text-[#014d00] uppercase tracking-wider">Our Information</h2>
                    
                    <div className="flex gap-6 items-start">
                      <div className="w-12 h-12 flex-shrink-0 bg-green-50 text-[#016400] rounded-full flex items-center justify-center">
                        <span className="material-symbols-outlined">location_on</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-[#014d00] mb-1">Campus Address</h3>
                        <p className="text-slate-600 leading-relaxed">
                          Heroes International School Campus,<br />
                          Calabar, Cross River State, Nigeria.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-6 items-start">
                      <div className="w-12 h-12 flex-shrink-0 bg-green-50 text-[#016400] rounded-full flex items-center justify-center">
                        <span className="material-symbols-outlined">call</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-[#014d00] mb-1">Phone Numbers</h3>
                        <p className="text-slate-600 leading-relaxed">
                          +234 (0) 803 000 0000<br />
                          +234 (0) 705 000 0000
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-6 items-start">
                      <div className="w-12 h-12 flex-shrink-0 bg-green-50 text-[#016400] rounded-full flex items-center justify-center">
                        <span className="material-symbols-outlined">mail</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-[#014d00] mb-1">Email Enquiries</h3>
                        <p className="text-slate-600 leading-relaxed">
                          admissions@heroesintlschool.com<br />
                          info@heroesintlschool.com
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="w-full aspect-video bg-zinc-100 rounded-sm border border-zinc-200 overflow-hidden relative">
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 p-6 text-center">
                      <span className="material-symbols-outlined text-5xl mb-4">map</span>
                      <p className="font-medium">Interactive Map Integration Coming Soon</p>
                      <p className="text-xs mt-1 italic">Visit us at our primary campus in Calabar</p>
                    </div>
                  </div>
                </div>
              </Reveal>

            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
}
