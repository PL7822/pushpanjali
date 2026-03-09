import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
        }`}
    > <div className="container mx-auto flex items-center justify-between py-3 px-4 md:px-8">

         
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 text-gold">

          <img
            src="/favicon.png"
            alt="Pushpanjali Chavan Photography"
            className="w-10 md:w-14 object-contain"
          />

          <span className="font-display text-lg md:text-2xl font-semibold tracking-wide">
            Pushpanjali Chavan
          </span>

        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm uppercase tracking-[0.2em] text-foreground/70 hover:text-gold transition-colors duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-3">

          {/* Desktop Call Button */}
          <a
            href="tel:+917776061313"
            className="hidden md:flex items-center gap-2 border border-gold text-gold px-5 py-2 text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-primary-foreground transition-all"
          >
            <Phone size={16} />
            Call
          </a>

          {/* Mobile Call Button */}
          <a
            href="tel:+917776061313"
            className="md:hidden flex items-center justify-center border border-gold text-gold p-2 rounded-full"
          >
            <Phone size={18} />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background/98 backdrop-blur-md animate-slide-down">
          <ul className="flex flex-col items-center gap-6 py-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm uppercase tracking-[0.2em] text-foreground/70 hover:text-gold transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

    </nav>
 

);
};

export default Navbar;
