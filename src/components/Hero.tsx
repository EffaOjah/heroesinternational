export default function Hero() {
  return (
    <section className="relative h-[100vh] min-h-[700px] w-full overflow-hidden flex items-center">
      <div className="absolute inset-0 z-0">
        <img
          alt="Heroes International Schools graduation"
          className="w-full h-full object-cover"
          src="/hero-image.png"
        />
        <div className="absolute inset-0 carousel-overlay"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full text-center lg:text-left mt-16 md:mt-0">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white font-extrabold tracking-widest text-xs md:text-sm uppercase mb-6 px-4 py-2 rounded-full drop-shadow-sm">
            <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80]"></span>
            VIRTUE IN ACADEMICS
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 md:mb-8 drop-shadow-lg">
            A Unique Experience In Learning
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 md:mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed drop-shadow-md font-medium px-4 md:px-0">
            Welcome to Heroes International Schools, where we nurture excellence and character. Our holistic approach ensures your child becomes a global leader through sound education and moral values.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center lg:justify-start px-4 md:px-0">
            <button className="bg-primary text-white px-8 md:px-10 py-4 md:py-5 rounded-lg font-extrabold text-base md:text-lg shadow-2xl hover:brightness-110 transition-all uppercase tracking-wide">
              READ MORE
            </button>
            <button className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-8 md:px-10 py-4 md:py-5 rounded-lg font-extrabold text-base md:text-lg hover:bg-white/20 transition-all uppercase tracking-wide">
              VIRTUAL TOUR
            </button>
          </div>
        </div>
      </div>
      
      <button className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white items-center justify-center hover:bg-white/20 transition-all">
        <span className="material-symbols-outlined">chevron_left</span>
      </button>
      <button className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white items-center justify-center hover:bg-white/20 transition-all">
        <span className="material-symbols-outlined">chevron_right</span>
      </button>

      <div className="absolute bottom-0 left-0 right-0 z-20 grid grid-cols-1 md:grid-cols-3 h-auto md:h-32">
        <div className="hidden md:flex relative overflow-hidden flex-col text-center cursor-pointer group h-full">
          <img src="/student-events.jpg" alt="Student Events" className="absolute inset-0 w-full h-full object-cover z-0 group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-primary/50 backdrop-blur-[2px] group-hover:bg-primary/30 group-hover:backdrop-blur-none transition-all duration-300 z-10"></div>
          <div className="relative z-20 p-6 md:p-8 text-white w-full h-full flex flex-col items-center justify-center">
            <h4 className="text-lg md:text-xl font-extrabold mb-1 drop-shadow-sm">STUDENT</h4>
            <p className="text-xs md:text-sm font-bold tracking-widest uppercase opacity-90 group-hover:opacity-100 transition-opacity drop-shadow-sm">EVENTS</p>
          </div>
        </div>
        
        <div className="hidden md:flex relative overflow-hidden flex-col text-center cursor-pointer group h-full">
          <img src="/school-portal.jpg" alt="School Portal" className="absolute inset-0 w-full h-full object-cover z-0 group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-secondary/50 backdrop-blur-[2px] group-hover:bg-secondary/30 group-hover:backdrop-blur-none transition-all duration-300 z-10"></div>
          <div className="relative z-20 p-6 md:p-8 text-white w-full h-full flex flex-col items-center justify-center">
            <h4 className="text-lg md:text-xl font-extrabold mb-1 drop-shadow-sm">SCHOOL</h4>
            <p className="text-xs md:text-sm font-bold tracking-widest uppercase opacity-90 group-hover:opacity-100 transition-opacity drop-shadow-sm">PORTAL</p>
          </div>
        </div>
        
        <div className="hidden md:flex relative overflow-hidden flex-col text-center cursor-pointer group h-full">
          <img src="/school-life.jpg" alt="School Life" className="absolute inset-0 w-full h-full object-cover z-0 group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-zinc-900/60 backdrop-blur-[2px] group-hover:bg-zinc-900/40 group-hover:backdrop-blur-none transition-all duration-300 z-10"></div>
          <div className="relative z-20 p-6 md:p-8 text-white w-full h-full flex flex-col items-center justify-center">
            <h4 className="text-lg md:text-xl font-extrabold mb-1 drop-shadow-sm">SCHOOL</h4>
            <p className="text-xs md:text-sm font-bold tracking-widest uppercase opacity-90 group-hover:opacity-100 transition-opacity drop-shadow-sm">LIFE</p>
          </div>
        </div>
      </div>
    </section>
  );
}
