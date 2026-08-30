import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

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
      className={`fixed z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? "top-3 left-1/2 -translate-x-1/2 rounded-full py-2.5 px-4 md:px-6 shadow-[0_12px_40px_rgba(29,29,31,0.12)] w-[calc(100%-2rem)] md:w-auto md:min-w-[700px] max-w-[920px] border border-[#1D1D1F]/10 bg-[#FAFAF8]/95 backdrop-blur-xl"
          : "top-0 left-0 right-0 py-5 px-5 md:px-8 w-full border-b border-white/15 bg-transparent"
      } flex justify-center`}
    >
      <div className="w-full max-w-7xl">
        <div className="flex justify-between items-center gap-4 md:gap-8">
          {/* Logo */}
            <a href="#hero" className="flex items-center gap-3 group shrink-0" aria-label="Studio Viana Frascino, início">
              <span className={`flex items-center justify-center rounded-full border font-medium tracking-[-0.08em] transition-all duration-500 ${isScrolled ? "h-8 w-8 border-[#AEA3A0] text-[#6F6663] text-[11px]" : "h-9 w-9 border-white/50 text-white text-xs"}`}>
                VF
              </span>
              <span className={`leading-[0.9] transition-colors duration-500 ${isScrolled ? "text-[#1D1D1F]" : "text-white"}`}>
                <span className="block text-[12px] md:text-[13px] font-medium tracking-[0.12em] uppercase">Studio Viana</span>
                <span className={`block text-[8px] md:text-[9px] tracking-[0.18em] uppercase mt-1 ${isScrolled ? "text-[#706E69]" : "text-white/65"}`}>Frascino · Odontologia Digital</span>
              </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 flex-1 justify-center">
            <ul className="flex gap-7">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`shine-link text-[13px] font-medium transition-colors whitespace-nowrap ${
                      isScrolled ? "text-[#706E69] hover:text-[#1D1D1F]" : "text-white/85 hover:text-white"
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
              className={`hidden md:flex bg-[#1D1D1F] hover:bg-[#837773] text-white rounded-full uppercase tracking-[0.16em] text-[10px] font-semibold transition-all ${isScrolled ? 'px-4 py-1.5 h-8' : 'px-5 py-2 h-10'}`}
            >
              <a href="https://wa.me/5545991491003?text=Ol%C3%A1%2C%20vim%20pelo%20o%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o." target="_blank" rel="noopener noreferrer">
                Agendar Avaliação
              </a>
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              className={`md:hidden p-2 transition-colors ${isScrolled ? "text-[#1D1D1F]" : "text-white"}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Fechar menu principal" : "Abrir menu principal"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <div
        id="mobile-navigation"
          className={`md:hidden absolute top-full left-0 w-full bg-[#FAFAF8] border-b border-[#1D1D1F]/10 shadow-xl transition-all duration-300 origin-top ${
          isMobileMenuOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col p-6 gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-base py-4 font-medium text-[#706E69] hover:text-[#837773] transition-colors border-b border-black/5 last:border-0"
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
