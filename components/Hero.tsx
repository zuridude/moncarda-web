export default function HeroSection() {
  return (
    <section className="min-h-[70vh] bg-stone-50 flex flex-col justify-center px-8 md:px-20">
      {/* Hero content */}
      <div className="max-w-3xl">
        <p className="text-xs tracking-[0.25em] uppercase text-stone-400 mb-8">
          Design & Development
        </p>

        <h1 className="text-5xl md:text-7xl font-serif font-normal leading-[1.1] text-stone-800 mb-8">
          We make things <br />
          <em className="text-stone-400">worth noticing.</em>
        </h1>

        <p className="text-base text-stone-400 leading-relaxed max-w-sm mb-12">
          A small studio focused on thoughtful digital work — built carefully,
          shipped with intention.
        </p>

        <div className="flex items-center gap-8">
          <button className="bg-stone-800 text-stone-50 text-xs tracking-widest uppercase px-8 py-4 hover:bg-stone-700 transition-colors">
            Start a project
          </button>
          <a
            href="#"
            className="text-xs tracking-widest uppercase text-stone-400 hover:text-stone-800 transition-colors underline underline-offset-4"
          >
            See our work
          </a>
        </div>
      </div>
    </section>
  );
}
