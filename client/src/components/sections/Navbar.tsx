import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoPrimary from "@assets/LOGO_VF2_1788116476383.png";
import logoWhite from "@assets/LOGO_VF_BRANCO_1788116476384.png";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLightNav, setIsLightNav] = useState(false);

  useEffect(() => {
    const updateNavTone = () => {
      const nav = document.querySelector("nav");
      const pointY = (nav?.getBoundingClientRect().bottom ?? 68) + 8;
      const elementBelowNav = document.elementFromPoint(window.innerWidth / 2, pointY);
      const sectionBelowNav = elementBelowNav?.closest<HTMLElement>("[data-nav-theme]");
      setIsLightNav(sectionBelowNav?.dataset.navTheme === "light");
    };

    updateNavTone();
    window.addEventListener("scroll", updateNavTone, { passive: true });
    window.addEventListener("resize", updateNavTone);
    return () => {
      window.removeEventListener("scroll", updateNavTone);
      window.removeEventListener("resize", updateNavTone);
    };
  }, []);

  const navLinks = [
    { name: "Início", href: "#hero" },
    { name: "Tratamentos", href: "#treatments" },
    { name: "Sobre", href: "#about" },
    { name: "Contato", href: "#contact" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex justify-center bg-white/[0.10] px-5 py-3 shadow-none backdrop-blur-2xl backdrop-saturate-150 md:px-8"
    >
      <div className="w-full max-w-7xl">
        <div className="flex justify-between items-center gap-4 md:gap-8">
          {/* Logo */}
            <a href="#hero" className="flex items-center group shrink-0" aria-label="Studio Viana Frascino, início">
              <img
                src={isLightNav ? logoPrimary : logoWhite}
                alt="Studio Viana Frascino — Odontologia Digital"
                className={`h-9 w-auto object-contain md:h-11 ${isLightNav ? "drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)]" : "drop-shadow-[0_1px_2px_rgba(29,29,31,0.38)]"}`}
              />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 flex-1 justify-center">
            <ul className="flex gap-7">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`shine-link text-[13px] font-medium transition-colors whitespace-nowrap ${
                       isLightNav
                         ? "text-[#837773] hover:text-[#5f514d]"
                         : "text-white/90 drop-shadow-[0_1px_2px_rgba(29,29,31,0.42)] hover:text-white"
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
              className="hidden h-9 rounded-full bg-[#1D1D1F] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-all hover:bg-[#837773] md:flex"
            >
              <a href="https://wa.me/5545991491003?text=Ol%C3%A1%2C%20vim%20pelo%20o%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o." target="_blank" rel="noopener noreferrer">
                Agendar Avaliação
              </a>
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              className={`p-2 transition-colors md:hidden ${isLightNav ? "text-[#837773]" : "text-white drop-shadow-[0_1px_2px_rgba(29,29,31,0.42)]"}`}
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
