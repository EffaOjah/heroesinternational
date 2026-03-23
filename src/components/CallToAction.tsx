import { Link } from 'react-router-dom';

export default function CallToAction() {
  return (
    <section id="admissions" className="bg-[#ffcc00] py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left: Text */}
        <div className="md:w-1/3 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#016400]">
            Enroll your Child Today!
          </h2>
        </div>

        {/* Right: Buttons Grid */}
        <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link 
            to="/apply" 
            className="border-2 border-[#016400] text-[#016400] hover:bg-[#016400] hover:text-white font-bold py-3 px-6 rounded-sm uppercase tracking-wider text-xs md:text-sm transition-colors text-center shadow-sm flex items-center justify-center"
          >
            APPLY FOR ADMISSION
          </Link>
          
          <Link 
            to="/contact" 
            className="border-2 border-[#016400] text-[#016400] hover:bg-[#016400] hover:text-white font-bold py-3 px-6 rounded-sm uppercase tracking-wider text-xs md:text-sm transition-colors text-center shadow-sm flex items-center justify-center"
          >
            SCHEDULE A VISIT
          </Link>
          
          <Link 
            to="/information" 
            className="border-2 border-[#016400] text-[#016400] hover:bg-[#016400] hover:text-white font-bold py-3 px-6 rounded-sm uppercase tracking-wider text-xs md:text-sm transition-colors text-center shadow-sm flex items-center justify-center"
          >
            DOWNLOAD PROSPECTUS
          </Link>
          
          <Link 
            to="/contact" 
            className="border-2 border-[#016400] text-[#016400] hover:bg-[#016400] hover:text-white font-bold py-3 px-6 rounded-sm uppercase tracking-wider text-xs md:text-sm transition-colors text-center shadow-sm flex items-center justify-center"
          >
            MAKE AN ENQUIRY
          </Link>
        </div>

      </div>
    </section>
  );
}
