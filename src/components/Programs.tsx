export default function Programs() {
  return (
    <section className="py-16 md:py-24 bg-white px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-4 md:gap-6">
          <div className="max-w-2xl">
            <span className="text-primary font-extrabold tracking-widest text-xs md:text-sm uppercase mb-2 block">CURRICULUM</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-on-surface">Our Educational Programs</h2>
          </div>
          <p className="text-on-surface-variant md:max-w-xs text-left md:text-right text-sm md:text-base">Comprehensive education from early years to senior secondary levels.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Creche */}
          <div className="bg-zinc-50 p-6 md:p-8 rounded-xl border border-zinc-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary text-2xl md:text-3xl">child_care</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-3">Creche</h3>
            <p className="text-on-surface-variant leading-relaxed text-sm md:text-base">A warm, safe, and nurturing environment for our youngest heroes to grow and explore.</p>
          </div>
          {/* Preschool */}
          <div className="bg-zinc-50 p-6 md:p-8 rounded-xl border border-zinc-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary text-2xl md:text-3xl">school</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-3">Preschool</h3>
            <p className="text-on-surface-variant leading-relaxed text-sm md:text-base">Laying the foundation of literacy and numeracy through play-based and structured learning.</p>
          </div>
          {/* Elementary */}
          <div className="bg-zinc-50 p-6 md:p-8 rounded-xl border border-zinc-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 sm:col-span-2 lg:col-span-1">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary text-2xl md:text-3xl">auto_stories</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-3">Elementary</h3>
            <p className="text-on-surface-variant leading-relaxed text-sm md:text-base">Building critical thinking and strong academic foundations in a supportive classroom setting.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
