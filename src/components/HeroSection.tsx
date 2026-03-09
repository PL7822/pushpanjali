import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="Photography studio" className="w-full h-full object-cover" />
        <div className="absolute inset-0 overlay-dark" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p
          className="text-sm md:text-base uppercase tracking-[0.4em] text-gold mb-6 opacity-0 animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          Photography Studio
        </p>
        <h1
          className="flex items-center justify-center gap-4 font-display text-5xl md:text-7xl lg:text-8xl font-light text-foreground mb-6 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.5s" }}
        >

          <img
            src="/favicon.png"
            alt="logo"
            className="w-8 sm:w-10 md:w-14 lg:w-20 object-contain"
          />

          Pushpanjali Chavan

        </h1>

        <p
          className="font-display text-xl md:text-2xl italic text-foreground/70 mb-10 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.8s" }}
        >
          Capturing Beautiful Moments
        </p>
        <a
          href="#contact"
          className="inline-block px-10 py-4 border border-gold text-gold uppercase text-sm tracking-[0.2em] hover:bg-gold hover:text-primary-foreground transition-all duration-500 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "1.1s" }}
        >
          Book a Shoot
        </a>

      </div>
      {/* Bottom Right Logo */}
      <img
        src="/logo.png"
        alt="Pushpanjali Chavan Photography"
        className="absolute right-6 bottom-14 w-24 sm:w-32 md:w-44 lg:w-52 opacity-80"
      />

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in" style={{ animationDelay: "1.5s" }}>
        <div className="w-px h-16 bg-gold/40 mx-auto mb-2" />
        <p className="text-xs uppercase tracking-[0.3em] text-foreground/40">Scroll</p>
      </div>
    </section>
  );
};

export default HeroSection;
