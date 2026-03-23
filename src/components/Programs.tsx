export default function Programs() {
  return (
    <section className="py-16 md:py-24 bg-white px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-4 md:gap-6">
          <div className="max-w-2xl">
            <span className="text-primary font-extrabold tracking-widest text-xs md:text-sm uppercase mb-2 block">CURRICULUM</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-on-surface">Our Educational Programs</h2>
          </div>
          <p className="text-on-surface-variant md:max-w-xs text-left md:text-right text-sm md:text-base">Comprehensive secondary education designed to prepare students for global leadership.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Junior Secondary */}
          <div className="bg-zinc-50 p-6 md:p-8 rounded-xl border border-zinc-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary text-2xl md:text-3xl">menu_book</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-3">Junior Secondary</h3>
            <p className="text-on-surface-variant leading-relaxed text-sm md:text-base">A strong foundational phase focusing on broad academic exploration and critical thinking skills for young teenagers.</p>
          </div>
          {/* Senior Secondary */}
          <div className="bg-zinc-50 p-6 md:p-8 rounded-xl border border-zinc-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary text-2xl md:text-3xl">science</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-3">Senior Secondary</h3>
            <p className="text-on-surface-variant leading-relaxed text-sm md:text-base">Specialized pathways in Sciences, Arts, and Commerce to prepare students for national and international examinations.</p>
          </div>
          {/* Advanced Level */}
          <div className="bg-zinc-50 p-6 md:p-8 rounded-xl border border-zinc-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 sm:col-span-2 lg:col-span-1">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary text-2xl md:text-3xl">school</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-3">Advanced Studies</h3>
            <p className="text-on-surface-variant leading-relaxed text-sm md:text-base">Rigorous preparatory programs including A-Levels and SAT prep for seamless transition into top-tier universities.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
