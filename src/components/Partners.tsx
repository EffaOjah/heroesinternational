export default function Partners() {
  return (
    <section className="py-12 bg-white px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-sans font-extrabold text-[#002B5B] text-center mb-10">
          Our Partners
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center opacity-80">
          {/* Using placeholder logos representing educational partners */}
          <div className="w-24 md:w-32 h-12 flex items-center justify-center font-bold text-xl text-slate-500 italic">British Council</div>
          <div className="w-24 md:w-32 h-12 flex items-center justify-center font-bold text-xl text-slate-500 italic">Cambridge</div>
          <div className="w-24 md:w-32 h-12 flex items-center justify-center font-bold text-xl text-slate-500 italic">WAEC</div>
          <div className="w-24 md:w-32 h-12 flex items-center justify-center font-bold text-xl text-slate-500 italic">NECO</div>
          <div className="w-24 md:w-32 h-12 flex items-center justify-center font-bold text-xl text-slate-500 italic">IELTS</div>
        </div>
      </div>
    </section>
  );
}
