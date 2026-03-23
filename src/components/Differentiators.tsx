export default function Differentiators() {
  return (
    <section className="py-16 md:py-24 bg-zinc-50 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-primary font-extrabold tracking-widest text-xs md:text-sm uppercase mb-2 block">WHY WE STAND OUT</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold">Our Specialized Focus</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-primary text-3xl md:text-4xl">biotech</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-4">STEM Excellence</h3>
            <p className="text-on-surface-variant text-sm md:text-base">Advanced Science, Technology, Engineering, and Math programs with state-of-the-art laboratory facilities.</p>
          </div>
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-primary text-3xl md:text-4xl">palette</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-4">Creative Arts</h3>
            <p className="text-on-surface-variant text-sm md:text-base">Nurturing creative expression through music, visual arts, and drama to build well-rounded individuals.</p>
          </div>
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center sm:col-span-2 md:col-span-1">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-primary text-3xl md:text-4xl">sports_soccer</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-4">Elite Athletics</h3>
            <p className="text-on-surface-variant text-sm md:text-base">Comprehensive sports programs that develop teamwork, discipline, and physical fitness.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
