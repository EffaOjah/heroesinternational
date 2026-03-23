export default function Extracurriculars() {
  return (
    <section className="py-16 md:py-24 bg-white px-4 md:px-8 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-sans font-extrabold text-[#002B5B] text-center mb-12">
          Extracurricular Activities
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Card 1 */}
          <div className="relative h-64 md:h-80 w-full overflow-hidden rounded-sm group">
            <img 
              src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=800&auto=format&fit=crop" 
              alt="Public Speaking" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
            <div className="absolute bottom-6 left-0 w-full text-center">
              <h3 className="text-white font-bold tracking-widest uppercase text-sm md:text-base">
                Public Speaking
              </h3>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative h-64 md:h-80 w-full overflow-hidden rounded-sm group">
            <img 
              src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=800&auto=format&fit=crop" 
              alt="Sports" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#016400]/90 via-black/30 to-transparent"></div>
            <div className="absolute bottom-6 left-0 w-full text-center">
              <h3 className="text-white font-bold tracking-widest uppercase text-sm md:text-base">
                Sports
              </h3>
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative h-64 md:h-80 w-full overflow-hidden rounded-sm group">
            <img 
              src="https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?q=80&w=800&auto=format&fit=crop" 
              alt="Music" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
            <div className="absolute bottom-6 left-0 w-full text-center">
              <h3 className="text-white font-bold tracking-widest uppercase text-sm md:text-base">
                Music
              </h3>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
