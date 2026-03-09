import { Camera, Heart, Baby, User, Sparkles } from "lucide-react";

const services = [
  { icon: Heart, title: "Wedding Photography", desc: "Capturing every emotion, ritual, and celebration of your special day with cinematic elegance." },
  { icon: Sparkles, title: "Pre Wedding Shoot", desc: "Romantic and dreamy couple sessions in stunning outdoor and indoor locations." },
  { icon: Camera, title: "Maternity Shoot", desc: "Celebrating the beautiful journey of motherhood with artistic and graceful portraits." },
  { icon: Baby, title: "Baby Shoot", desc: "Adorable and creative baby photography that captures those precious early moments." },
  { icon: User, title: "Portrait Photography", desc: "Professional portraits with dramatic lighting and artistic composition." },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-card">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-gold mb-4">What We Offer</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
            Our <span className="italic">Services</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="group p-8 border border-border hover:border-gold/50 transition-all duration-500 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-gold/30 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-500">
                <service.icon className="w-7 h-7 text-gold" />
              </div>
              <h3 className="font-display text-xl mb-4 text-foreground">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
