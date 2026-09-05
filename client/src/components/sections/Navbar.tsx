import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import brandAsset from "@assets/729648989_17979701607046022_4830402795257935377_n_1788612182720.jpg";

const whatsapp = "https://wa.me/5585999378716?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Hadiant%20Clinic%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.";
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = [["A clínica", "#about"], ["Tratamentos", "#treatments"], ["Equipe", "#specialist"], ["Contato", "#contact"]];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return <nav className={`sticky left-0 right-0 top-0 z-50 px-5 py-4 transition-[background-color,box-shadow,border-color] duration-500 ease-out md:px-10 ${
    scrolled
      ? "border-b border-[#3f3730]/10 bg-[#EFEEEB]/90 shadow-[0_8px_30px_rgba(63,55,48,0.08)] backdrop-blur-md"
      : "border-b border-transparent bg-[#EFEEEB]"
  }`}>
    <div className="mx-auto flex max-w-7xl items-center justify-between">
      <a href="#hero" className="flex items-center gap-3" aria-label="Hadiant Clinic, início">
        <img src={brandAsset} alt="Hadiant Clinic" className="h-10 w-10 rounded-full object-cover ring-1 ring-[#B8874A]/50" />
        <span className="font-display text-xl tracking-[0.08em] text-[#3f3730]">HADIANT <small className="block font-sans text-[7px] tracking-[0.3em] text-[#9a6e3e]">CLINIC</small></span>
      </a>
      <div className="hidden items-center gap-8 md:flex">{links.map(([name, href]) => <a key={name} href={href} className="shine-link text-xs uppercase tracking-[0.13em] text-[#3f3730]/75 hover:text-[#9a6e3e]">{name}</a>)}</div>
      <a href={whatsapp} target="_blank" rel="noreferrer" className="hidden rounded-full bg-[#3f3730] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#EFDCB5] transition hover:bg-[#9a6e3e] md:block">Agendar avaliação</a>
      <button className="text-[#3f3730] md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Fechar menu" : "Abrir menu"}>{open ? <X /> : <Menu />}</button>
    </div>
    <div className={`${open ? "max-h-96 py-4 opacity-100" : "max-h-0 opacity-0"} overflow-hidden transition-all md:hidden`}>
      {links.map(([name, href]) => <a key={name} href={href} onClick={() => setOpen(false)} className="block border-t border-[#3f3730]/10 py-4 text-sm text-[#3f3730]">{name}</a>)}
      <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-2 block rounded-full bg-[#3f3730] px-5 py-3 text-center text-xs uppercase tracking-[0.12em] text-[#EFDCB5]">Agendar avaliação</a>
    </div>
  </nav>;
}