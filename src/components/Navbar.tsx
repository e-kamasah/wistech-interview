import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logoImage from '../assets/Wistech-Logo-header-02.webp'

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050d1a]/95 backdrop-blur-md shadow-lg shadow-cyan-900/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <a href="#" className="flex items-center">
            <img
              src={logoImage}
              alt="Wistech Solutions"
              className="h-9 md:h-11 w-auto object-contain"
              style={{
                filter: "brightness(70) invert(0)",
              }}
            />
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-gray-300 hover:text-[#59c7f2] text-sm font-medium transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#59c7f2] to-[#00ff9f] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
            <a
              href="#quote"
              className="px-5 py-2.5 rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-cyan-500/40 hover:scale-105 transition-all duration-200"
              style={{
                background: "linear-gradient(135deg, #59c7f2, #00ff9f)",
                color: "#050d1a",
              }}
            >
              Free Quote
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-300 hover:text-white p-1"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#050d1a]/98 backdrop-blur-md px-4 py-4 border-t border-white/5 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-gray-300 hover:text-[#59c7f2] text-sm font-medium py-2 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#quote"
            onClick={() => setOpen(false)}
            className="mt-2 px-5 py-3 rounded-lg font-semibold text-sm text-center hover:opacity-90 transition-all"
            style={{
              background: "linear-gradient(135deg, #59c7f2, #00ff9f)",
              color: "#050d1a",
            }}
          >
            Free Quote
          </a>
        </div>
      </div>
    </nav>
  );
}