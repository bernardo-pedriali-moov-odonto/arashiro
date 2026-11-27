import { SiWhatsapp } from "react-icons/si";
import { whatsappUrl } from "@/config/siteConfig";

export function FloatingWhatsApp() {
  return <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Falar com a recepção pelo WhatsApp" className="group fixed bottom-5 right-5 z-50 rounded-full border border-[#BFA06A]/55 bg-[#1F3A52] p-3.5 text-[#F7E8C6] shadow-[0_12px_30px_rgba(20,39,56,.22)] transition duration-300 hover:-translate-y-1 hover:bg-[#142738] md:bottom-7 md:right-7"><SiWhatsapp className="h-6 w-6" aria-hidden="true"/><span className="pointer-events-none absolute right-full top-1/2 mr-4 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#FAF8F5] px-3 py-2 text-xs font-medium text-[#1F3A52] opacity-0 shadow-md transition group-hover:opacity-100">Falar com a recepção</span></a>;
}
