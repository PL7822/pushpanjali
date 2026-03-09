import { Instagram, Facebook, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border pt-14 pb-8 px-6">
      <div className="container mx-auto grid md:grid-cols-3 gap-10 items-start">

        {/* Logo Section */}
        <div>
          <img
            src="/logo.png"
            alt="Pushpanjali Chavan Photography"
            className="h-32 mb-4"
          />

          <p className="text-sm text-muted-foreground">
            Professional photography capturing your most beautiful memories.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>

          <div className="flex flex-col gap-3 text-sm text-muted-foreground">

            <a href="#home" className="hover:text-gold transition">
              Home
            </a>

            <a href="#portfolio" className="hover:text-gold transition">
              Portfolio
            </a>

            <a href="#services" className="hover:text-gold transition">
              Services
            </a>

            <a href="#about" className="hover:text-gold transition">
              About
            </a>

            <a href="#contact" className="hover:text-gold transition">
              Contact
            </a>

          </div>
        </div>

        {/* Contact + Social */}
        <div>

          <h3 className="text-lg font-semibold mb-4">Contact</h3>

          <p className="text-sm text-muted-foreground mb-2">
            Pimpri Chinchwad, Pune
          </p>

          <p className="text-sm text-muted-foreground mb-4">
            Phone: 7776061313
          </p>

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/917776061313"
            target="_blank"
            className="inline-block bg-green-500 text-white px-4 py-2 rounded-md text-sm hover:bg-green-600 transition mb-6"
          >
            Chat on WhatsApp
          </a>

          {/* Social Icons */}
          <div className="flex gap-4">

            <a
              href="https://www.instagram.com/pushpanjali_chavan_photography/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:border-gold hover:text-gold transition"
            >
              <Instagram size={18} />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:border-gold hover:text-gold transition"
            >
              <Facebook size={18} />
            </a>

            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:border-gold hover:text-gold transition"
            >
              <Youtube size={18} />
            </a>

          </div>

        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="text-center mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
        © {new Date().getFullYear()} Pushpanjali Chavan Photography. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;