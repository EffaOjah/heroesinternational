import { useState } from 'react';

export default function TopNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <nav className="flex justify-between items-center w-full px-4 md:px-8 py-4 md:py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 z-50">
          <img src="/logo.png" alt="Heroes International Schools" className="h-12 md:h-14 w-auto object-contain rounded-full p-0.5 shadow-md" />
          <div className="text-xl md:text-2xl font-extrabold tracking-tight text-white drop-shadow-md hidden sm:block">
            Heroes International Schools
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <a className="text-white font-bold border-b-2 border-primary pb-1" href="#">Home</a>
          <a className="text-white/90 font-medium hover:text-white transition-colors drop-shadow-sm" href="#">Programs</a>
          <a className="text-white/90 font-medium hover:text-white transition-colors drop-shadow-sm" href="#">About</a>
          <a className="text-white/90 font-medium hover:text-white transition-colors drop-shadow-sm" href="#">Teachers</a>
          <a className="text-white/90 font-medium hover:text-white transition-colors drop-shadow-sm" href="#">Contact</a>
          <a className="text-white font-semibold hover:text-white/80 transition-colors drop-shadow-sm" href="#">School Portal</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="bg-primary text-white px-8 py-2.5 rounded-lg font-bold hover:brightness-110 transition-all shadow-lg">
            Apply Now
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden z-50 text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-3xl">
            {isOpen ? 'close' : 'menu'}
          </span>
        </button>

        {/* Mobile Navigation Menu */}
        <div
          className={`fixed inset-0 bg-black/95 backdrop-blur-md z-40 flex flex-col items-center justify-center space-y-8 transition-opacity duration-300 md:hidden ${
            isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          <a className="text-white text-2xl font-bold" href="#" onClick={() => setIsOpen(false)}>Home</a>
          <a className="text-white/90 text-2xl font-medium" href="#" onClick={() => setIsOpen(false)}>Programs</a>
          <a className="text-white/90 text-2xl font-medium" href="#" onClick={() => setIsOpen(false)}>About</a>
          <a className="text-white/90 text-2xl font-medium" href="#" onClick={() => setIsOpen(false)}>Teachers</a>
          <a className="text-white/90 text-2xl font-medium" href="#" onClick={() => setIsOpen(false)}>Contact</a>
          <a className="text-white text-2xl font-semibold" href="#" onClick={() => setIsOpen(false)}>School Portal</a>
          <button className="bg-primary text-white px-10 py-4 rounded-lg font-bold text-xl mt-4">
            Apply Now
          </button>
        </div>
      </nav>
    </header>
  );
}
