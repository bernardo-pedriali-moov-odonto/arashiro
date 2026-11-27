import { Clock3, MapPin, MessageCircle, Phone } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";

export function Location() {
  return <section className="border-t border-[#E3DDD3] bg-[#FAF8F5] py-20 md:py-24">
    <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-10 lg:grid-cols-[1fr_1fr] lg:items-center">
      <FadeIn><span className="editorial-label">VISITE A ARASHIRO</span><h2 className="section-title mt-5 max-w-xl text-[#142738]">Um cuidado próximo, <span className="display-serif italic text-[#A68650]">em cada detalhe.</span></h2><p className="mt-5 max-w-lg text-sm leading-7 text-[#6B655E]">Estamos em São Paulo e será um prazer receber você. A clínica conta com estacionamento próprio frontal para pacientes.</p><a href={siteConfig.address.mapsUrl} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-3 rounded-full border border-[#1F3A52]/25 px-5 py-3 text-[10px] font-semibold uppercase tracking-[.13em] text-[#1F3A52] transition hover:bg-[#F1ECE4]"><MapPin size={15}/>Ver no Google Maps</a></FadeIn>
      <FadeIn delay={.12} direction="left"><div className="relative min-h-[330px] overflow-hidden bg-[#E4DDD2]"><img src="/images/fachada-clinica.jpg" alt="Fachada da Arashiro Odontologia Integrada" loading="lazy" className="absolute inset-0 h-full w-full object-cover"/><div className="absolute inset-x-4 bottom-4 flex items-center gap-3 bg-[#FAF8F5]/95 p-4 shadow-md backdrop-blur-sm"><MapPin size={18} className="shrink-0 text-[#A68650]"/><div><p className="text-xs font-semibold text-[#1F3A52]">Estacionamento próprio no local</p><p className="mt-1 text-[10px] text-[#6B655E]">Acesso frontal para pacientes</p></div></div></div></FadeIn>
      <div className="grid grid-cols-1 gap-5 border-t border-[#E3DDD3] pt-7 sm:grid-cols-3 lg:col-span-2">
        <div className="flex gap-3"><MapPin className="shrink-0 text-[#A68650]" size={17}/><div><p className="text-[9px] uppercase tracking-[.15em] text-[#8A7046]">Endereço</p><p className="mt-1 text-sm text-[#1F3A52]">{siteConfig.address.street}<br/>{siteConfig.address.cityState}</p></div></div>
        <div className="flex gap-3"><Clock3 className="shrink-0 text-[#A68650]" size={17}/><div><p className="text-[9px] uppercase tracking-[.15em] text-[#8A7046]">Horários</p><p className="mt-1 text-sm leading-6 text-[#1F3A52]">{siteConfig.hours}</p></div></div>
        <div className="flex gap-3"><Phone className="shrink-0 text-[#A68650]" size={17}/><div><p className="text-[9px] uppercase tracking-[.15em] text-[#8A7046]">WhatsApp</p><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="mt-1 block text-sm text-[#1F3A52] hover:underline">{siteConfig.whatsappDisplay}</a><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wider text-[#8A7046]"><MessageCircle size={12}/>Falar com a equipe</a></div></div>
      </div>
    </div>
  </section>;
}
