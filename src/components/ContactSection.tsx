import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `Hello Pushpanjali,

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Message:
${formData.message}`;

    const whatsappURL = `https://wa.me/917776061313?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  };

  return (<section id="contact" className="section-padding bg-card">


    <div className="container mx-auto max-w-6xl">

      {/* Heading */}
      <div className="text-center mb-16">
        <p className="text-sm uppercase tracking-[0.3em] text-gold mb-4">
          Get in Touch
        </p>

        <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
          Contact <span className="italic">Us</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

        {/* Contact Info */}
        <div>

          <h3 className="font-display text-2xl text-foreground mb-8">
            Let's Create Something Beautiful
          </h3>

          <div className="space-y-6 mb-10">

            <a
              href="tel:+917776061313"
              className="flex items-center gap-4 text-muted-foreground hover:text-gold transition-colors"
            >
              <Phone className="w-5 h-5 text-gold" />
              <span>+91 7776061313</span>
            </a>

            <a
              href="mailto:pushpanjalichavan@gmail.com"
              className="flex items-center gap-4 text-muted-foreground hover:text-gold transition-colors"
            >
              <Mail className="w-5 h-5 text-gold" />
              <span>pushpanjalichavan@gmail.com</span>
            </a>

            <div className="flex items-center gap-4 text-muted-foreground">
              <MapPin className="w-5 h-5 text-gold" />
              <span>Pimpri Chinchwad, Maharashtra</span>
            </div>

          </div>

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/917776061313?text=Hi%20Pushpanjali,%20I%20would%20like%20to%20book%20a%20photography%20session."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-green-600 text-white text-sm uppercase tracking-[0.15em] rounded-md hover:bg-green-700 transition"
          >
            <MessageCircle className="w-5 h-5" />
            Book via WhatsApp
          </a>

        </div>

        {/* Contact Form */}
        <div className="bg-background border border-border p-8 rounded-lg shadow-md">

          <form onSubmit={handleSubmit} className="space-y-6">

            <input
              type="text"
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none transition-colors text-sm"
            />

            <input
              type="email"
              placeholder="Your Email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none transition-colors text-sm"
            />

            <input
              type="tel"
              placeholder="Your Phone"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="w-full px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none transition-colors text-sm"
            />

            <textarea
              placeholder="Your Message"
              rows={5}
              required
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full px-4 py-3 bg-card border border-border text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none transition-colors text-sm resize-none"
            />

            <button
              type="submit"
              className="w-full px-8 py-4 border border-gold text-gold uppercase text-sm tracking-[0.2em] hover:bg-gold hover:text-primary-foreground transition-all duration-500"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>

  </section>


  );
};

export default ContactSection;
