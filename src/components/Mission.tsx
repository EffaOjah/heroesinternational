export default function Mission() {
  return (
    <section className="py-16 md:py-24 bg-white border-b border-zinc-100 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          <div>
            <span className="text-primary font-extrabold tracking-widest text-xs md:text-sm uppercase mb-4 block">ABOUT THE SCHOOL</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-on-surface mb-6">Our Mission</h2>
            <p className="text-xl md:text-2xl text-on-surface-variant font-medium leading-relaxed italic border-l-4 border-primary pl-6 md:pl-8 py-2">
              "To nurture a generation of leaders through the integration of <span className="text-primary font-extrabold">Virtue in Academics</span>, ensuring every student excels both intellectually and morally."
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-100 text-center sm:text-left">
              <span className="material-symbols-outlined text-primary mb-4 text-3xl">verified_user</span>
              <h4 className="font-bold mb-2 text-lg">Integrity</h4>
              <p className="text-sm text-on-surface-variant">We uphold the highest moral standards in all our academic pursuits.</p>
            </div>
            <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-100 text-center sm:text-left">
              <span className="material-symbols-outlined text-primary mb-4 text-3xl">emoji_events</span>
              <h4 className="font-bold mb-2 text-lg">Excellence</h4>
              <p className="text-sm text-on-surface-variant">Striving for the best in every student's unique learning journey.</p>
            </div>
            <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-100 text-center sm:text-left">
              <span className="material-symbols-outlined text-primary mb-4 text-3xl">groups</span>
              <h4 className="font-bold mb-2 text-lg">Community</h4>
              <p className="text-sm text-on-surface-variant">Fostering a sense of belonging and global citizenship.</p>
            </div>
            <div className="bg-zinc-50 p-6 rounded-xl border border-zinc-100 text-center sm:text-left">
              <span className="material-symbols-outlined text-primary mb-4 text-3xl">lightbulb</span>
              <h4 className="font-bold mb-2 text-lg">Innovation</h4>
              <p className="text-sm text-on-surface-variant">Embracing modern techniques to prepare students for the future.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
