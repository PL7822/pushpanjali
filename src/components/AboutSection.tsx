import { MapPin, Award, Camera } from "lucide-react";
import portraitImg from "@/assets/pushpanjali.png";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[3/4] overflow-hidden">
              <img src={portraitImg} alt="Photographer" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-gold/60 hidden lg:block" />
          </div>

          {/* Content */}
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-gold mb-4">About</p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-foreground mb-8">
              The <span className="italic">Photographer</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Hello! I'm Pushpanjali Chavan, a passionate photographer based in Pimpri Chinchwad. 
              With years of experience capturing life's most precious moments, I specialize in 
              creating timeless photographs that tell your unique story.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10">
              From the grandeur of weddings to the tenderness of maternity sessions and the 
              joy of newborn photography, every shoot is crafted with artistic vision and 
              heartfelt dedication.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-gold flex-shrink-0" />
                <span className="text-sm text-foreground">5+ Years Experience</span>
              </div>
              <div className="flex items-center gap-3">
                <Camera className="w-5 h-5 text-gold flex-shrink-0" />
                <span className="text-sm text-foreground">500+ Shoots</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0" />
                <span className="text-sm text-foreground">Pimpri Chinchwad</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
