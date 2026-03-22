export default function Footer() {
  return (
    <footer className="bg-[#012600] w-full pt-16 pb-8 border-t border-[#013900]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 px-4 md:px-8 max-w-7xl mx-auto text-white">
        <div className="col-span-1 lg:col-span-1">
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <img src="/logo.png" alt="Heroes International Schools" className="h-10 md:h-12 w-auto object-contain rounded-full p-0.5 shadow-sm" />
            <div className="text-xl md:text-2xl font-extrabold text-primary">Heroes International Schools</div>
          </div>
          <p className="text-zinc-400 mb-6 italic text-sm md:text-base">"VIRTUE IN ACADEMICS"</p>
          <div className="flex gap-4">
            <span className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer"><span className="material-symbols-outlined text-base">public</span></span>
            <span className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer"><span className="material-symbols-outlined text-base">link</span></span>
            <span className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer"><span className="material-symbols-outlined text-base">alternate_email</span></span>
          </div>
        </div>
        <div>
          <h5 className="font-extrabold text-white mb-4 md:mb-6 uppercase tracking-wider text-sm">Quick Links</h5>
          <ul className="space-y-3 md:space-y-4">
            <li><a className="text-zinc-400 hover:text-primary transition-colors block text-sm md:text-base" href="#">Privacy Policy</a></li>
            <li><a className="text-zinc-400 hover:text-primary transition-colors block text-sm md:text-base" href="#">Terms of Service</a></li>
            <li><a className="text-zinc-400 hover:text-primary transition-colors block text-sm md:text-base" href="#">Calabar Campus</a></li>
            <li><a className="text-zinc-400 hover:text-primary transition-colors block text-sm md:text-base" href="#">Admissions</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-extrabold text-white mb-4 md:mb-6 uppercase tracking-wider text-sm">Our Campus</h5>
          <p className="text-zinc-400 mb-4 leading-relaxed text-sm md:text-base">
            No 5 Atimbo Road,<br />
            234087.
          </p>
          <p className="text-zinc-400 mb-2 font-medium text-sm md:text-base">+234 123 4567</p>
          <p className="text-zinc-400 font-medium text-sm md:text-base break-all">admissions@heroesinternational.edu.ng</p>
        </div>
        <div>
          <h5 className="font-extrabold text-white mb-4 md:mb-6 uppercase tracking-wider text-sm">Newsletter</h5>
          <p className="text-zinc-400 mb-4 text-sm">Stay updated with our events and school calendar.</p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input className="bg-zinc-900 border-zinc-800 text-white rounded-lg px-4 py-3 sm:py-2 w-full focus:ring-2 focus:ring-primary transition-all placeholder:text-zinc-600 text-sm md:text-base" placeholder="Email" type="email" />
            <button className="bg-primary text-white px-6 py-3 sm:py-2 rounded-lg hover:brightness-110 transition-all flex items-center justify-center"><span className="material-symbols-outlined">send</span></button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 md:mt-16 pt-8 border-t border-zinc-900 text-center">
        <p className="text-zinc-500 text-xs md:text-sm">© 2024 Heroes International Schools, Calabar. All rights reserved.</p>
      </div>
    </footer>
  );
}
