export default function WhatWeOffer() {
  return (
    <section className="py-16 md:py-24 bg-white px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-sans font-extrabold text-[#002B5B] text-center mb-12">
          What we offer
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Card 1 */}
          <div className="bg-zinc-50 p-8 md:p-10 rounded-sm text-center shadow-sm hover:shadow-md transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-blue-500 text-3xl">school</span>
            </div>
            <h3 className="text-sm font-bold tracking-widest uppercase mb-4 text-[#002B5B]">
              Academic Activities
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Heroes International School comprises Junior and Senior secondary levels focused on fostering virtue, leadership, and academic excellence.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-zinc-50 p-8 md:p-10 rounded-sm text-center shadow-sm hover:shadow-md transition-shadow">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-purple-500 text-3xl">sports_volleyball</span>
            </div>
            <h3 className="text-sm font-bold tracking-widest uppercase mb-4 text-[#002B5B]">
              School Life
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our students are involved in a wide range of extra-curricular activities without compromising their expected academic performance.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-zinc-50 p-8 md:p-10 rounded-sm text-center shadow-sm hover:shadow-md transition-shadow">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-green-500 text-3xl">groups</span>
            </div>
            <h3 className="text-sm font-bold tracking-widest uppercase mb-4 text-[#002B5B]">
              Leadership Training
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              We provide an outstanding leadership training package: leadership development as exactly what defines our students.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
