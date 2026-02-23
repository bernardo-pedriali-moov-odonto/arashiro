import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

import logo from "@assets/marca-dagua-03-scaled-e1771785265390_1771790544739.png";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#hero" },
    { name: "Tratamentos", href: "#treatments" },
    { name: "Sobre", href: "#about" },
    { name: "Contato", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed z-50 transition-all duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
        isScrolled
          ? "top-4 left-1/2 -translate-x-1/2 rounded-full py-3 px-6 shadow-2xl w-auto min-w-[320px] md:min-w-[680px] max-w-[900px] border border-primary/20 bg-[#F2EDE4]"
          : "top-0 left-0 right-0 rounded-none py-4 px-8 w-full border-b border-white/10 bg-transparent"
      } flex justify-center`}
    >
      <div className="w-full max-w-7xl">
        <div className="flex justify-between items-center gap-4 md:gap-8">
          {/* Logo */}
          <a href="#hero" className="flex items-center group shrink-0">
            <img 
              src={logo} 
              alt="Nuráli Odontologia" 
              className={`transition-all duration-300 object-contain ${isScrolled ? 'h-8 md:h-10' : 'h-10 md:h-14'}`}
            />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 flex-1 justify-center">
            <ul className="flex gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`text-[15px] font-sans transition-colors whitespace-nowrap ${
                      isScrolled ? "text-[#6F6B64] hover:text-[#2B2B2B]" : "text-white/90 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <Button
              asChild
              className={`hidden md:flex bg-[#C6A35A] hover:bg-[#A8843F] text-[#FAF8F4] rounded-full uppercase tracking-widest text-[11px] font-semibold transition-all border-1.5 border-[#C6A35A] hover:border-[#A8843F] ${isScrolled ? 'px-4 py-1.5 h-8' : 'px-5 py-2 h-10'}`}
            >
              <a href="https://wa.me/5545991491003?text=Ol%C3%A1%2C%20vim%20pelo%20o%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o." target="_blank" rel="noopener noreferrer">
                Agendar Avaliação
              </a>
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              className={`md:hidden p-2 transition-colors ${isScrolled ? "text-[#2B2B2B]" : "text-white"}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-[#F2EDE4] border-b border-primary/20 shadow-lg transition-all duration-300 origin-top ${
          isMobileMenuOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col p-6 gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg py-4 font-sans text-[#6F6B64] hover:text-[#C6A35A] transition-colors border-b border-black/5 last:border-0"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
