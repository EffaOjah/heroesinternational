import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const IMAGES = [
  "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2000&auto=format&fit=crop", // Campus Building
"https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=2000&auto=format&fit=crop", // Studying/Library
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2000&auto=format&fit=crop", // Students learning
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2000&auto=format&fit=crop"  // Education/Classroom
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % IMAGES.length);
    }, 5000); // Crossfade every 5 seconds
    
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[100dvh] min-h-[500px] flex items-center pt-40 md:pt-40 overflow-hidden bg-slate-900">
      {/* Background Image Carousel */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence mode="popLayout">
          <motion.img 
            key={currentIndex}
            src={IMAGES[currentIndex]}
            alt="Heroes International School background" 
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </AnimatePresence>
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/60 md:bg-black/50 bg-gradient-to-r from-black/80 to-transparent z-0"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8">
        <motion.div 
          className="max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-5xl xl:text-7xl font-sans font-extrabold tracking-tight text-white mb-4 leading-tight drop-shadow-lg uppercase">
            Heroes International<br/>School
          </h1>
          
          <p className="text-xl md:text-2xl text-amber-400 font-bold mb-8 drop-shadow-md font-serif italic">
            "Virtue in Academics"
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/apply" className="bg-amber-400 hover:bg-amber-300 text-[#014d00] px-8 py-3 md:py-4 w-fit text-sm font-black transition-all shadow-xl hover:shadow-amber-400/20 hover:-translate-y-1 uppercase tracking-[0.15em] border border-transparent flex items-center justify-center gap-2 group">
              Apply for Admission
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
