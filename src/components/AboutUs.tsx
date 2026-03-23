export default function AboutUs() {
  return (
    <section id="about" className="py-16 md:py-24 bg-[#fdfbf7] px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 lg:gap-20">
        
        {/* Left Column: Text Content */}
        <div className="md:w-1/2 flex flex-col justify-center">
          <h2 className="text-xl md:text-2xl font-bold font-sans text-slate-900 mb-6 uppercase tracking-wider">
            About Us
          </h2>
          
          <div className="space-y-4 text-slate-700 text-sm md:text-base leading-relaxed mb-10">
            <p>
              Founded in 2006, Heroes International School is a dynamic 
              co-educational school in Nigeria dedicated to connecting 
              people and ideas. We provide an exceptional educational experience 
              built on a strong foundation of high moral standards and unmatched 
              academic rigor, ensuring every student is prepared to lead globally.
            </p>
            <p>
              Our learning programs focus on developing academic excellence, critical 
              thinking skills, problem-solving abilities, and global awareness. We 
              encourage our students to reach their highest potential in a carefully 
              designed environment. 
            </p>
            <p>
              Located in the heart of Calabar, our campus provides a serene and secure 
              environment for all our learners. We combine modern teaching methods with 
              a deep respect for our cultural heritage, fostering a well-rounded 
              development strategy.
            </p>
          </div>

          
        </div>

        {/* Right Column: Image */}
        <div className="md:w-1/2">
          <img 
            src="/girl.jpg" 
            alt="School leadership" 
            className="w-full h-full min-h-[500px] object-cover rounded-sm shadow-xl"
          />
        </div>

      </div>
    </section>
  );
}
