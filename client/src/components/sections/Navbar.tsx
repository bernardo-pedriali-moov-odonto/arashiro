import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";

const links = [
  ["Equipe", "#specialist"],
  ["Câmera Intra-oral", "#camera"],
  ["Especialidades", "#treatments"],
  ["A Clínica", "#about"],
  ["Como Funciona", "#como-funciona"],
  ["Contato", "#contact"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav aria-label="Navegação principal" className={`fixed inset-x-0 top-0 z-50 border-b border-white/15 px-5 backdrop-blur-md transition-all duration-300 md:px-10 ${open ? "bg-[#142738]/95 py-3" : scrolled ? "bg-[#142738]/85 py-2 shadow-[0_8px_28px_rgba(20,39,56,.15)]" : "bg-[#142738]/35 py-3"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <a href="#hero" aria-label={`${siteConfig.brandName}, início`}><img src="/brand/logo-arashiro-transparente.png" alt={siteConfig.brandName} className="h-[58px] w-[58px] object-contain brightness-0 invert md:h-[70px] md:w-[70px]" /></a>
        <div className="hidden items-center gap-7 lg:flex">{links.map(([label, href]) => <a key={href} href={href} className="shine-link text-[10px] font-medium uppercase tracking-[.13em] text-[#FAF8F5]/90 hover:text-[#F7E8C6]">{label}</a>)}</div>
        <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full bg-[#F7E8C6] px-5 py-3 text-[10px] font-semibold uppercase tracking-[.12em] text-[#142738] transition hover:bg-[#FAF8F5] md:inline-flex"><MessageCircle size={14} />Agendar Avaliação</a>
        <button type="button" onClick={() => setOpen(!open)} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} className="rounded-full border border-white/30 p-2 text-[#FAF8F5] lg:hidden">{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
      <div className={`${open ? "visible max-h-[430px] py-4 opacity-100" : "invisible max-h-0 opacity-0"} overflow-hidden transition-all duration-300 lg:hidden`}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="block border-t border-white/15 py-3.5 text-sm text-[#FAF8F5]">{label}</a>)}
        <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="mt-3 block rounded-full bg-[#F7E8C6] px-5 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-[#142738]">Agendar Avaliação</a>
      </div>
    </nav>
  );
}
