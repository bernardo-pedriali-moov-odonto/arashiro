import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoIcon from "@assets/instituto-blanche-icon-new.png";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Início", href: "#hero" },
    { name: "Tratamentos", href: "#treatments" },
    { name: "Sobre", href: "#about" },
    { name: "Contato", href: "#contact" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex justify-center bg-[#07285A] px-5 py-3 shadow-[0_1px_18px_rgba(7,40,90,0.3)] md:px-8"
    >
      <div className="w-full max-w-7xl">
        <div className="flex justify-between items-center gap-4 md:gap-8">
          {/* Logo */}
            <a href="#hero" className="group flex shrink-0 items-center gap-2.5 md:gap-4" aria-label="Instituto Blanche, início">
              <img
                src={logoIcon}
                alt=""
                className="h-14 w-14 shrink-0 object-contain md:h-20 md:w-20"
              />
              <span className="text-white">
                <span className="block whitespace-nowrap text-[17px] font-bold leading-none tracking-[-0.025em] md:text-[26px]">
                  Instituto Blanche
                </span>
                <span className="mt-1.5 block whitespace-nowrap text-[8px] font-normal leading-none tracking-[0.17em] text-white/90 md:text-[12px]">
                  Medicina e Odontologia
                </span>
              </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 flex-1 justify-center">
            <ul className="flex gap-7">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="shine-link whitespace-nowrap text-[13px] font-medium text-white/85 transition-colors hover:text-white"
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
              className="hidden h-9 rounded-full bg-[#F9D27A] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#07285A] ring-1 ring-[#F9D27A] transition-all hover:bg-white md:flex"
            >
              <a href="https://wa.me/5541992438487?text=Ol%C3%A1%2C%20vim%20pelo%20o%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o." target="_blank" rel="noopener noreferrer">
                Agendar Avaliação
              </a>
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              className="p-2 text-white transition-colors md:hidden"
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
          className={`md:hidden absolute top-full left-0 w-full bg-[#07285A] border-b border-[#F9D27A]/35 shadow-xl transition-all duration-300 origin-top ${
          isMobileMenuOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col p-6 gap-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-base py-4 font-medium text-white/85 hover:text-white transition-colors border-b border-white/15 last:border-0"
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
