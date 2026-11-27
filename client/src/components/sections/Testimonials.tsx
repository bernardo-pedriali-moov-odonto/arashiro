import { Check, Eye, HeartHandshake, WalletCards } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

const values = [
  [Eye,"Diagnóstico visível","Você acompanha as imagens ampliadas e entende o que está sendo avaliado."],
  [HeartHandshake,"Cuidado integrado","Especialistas dedicados trabalham em conjunto, no mesmo lugar."],
  [WalletCards,"Planejamento transparente","As prioridades e o orçamento são conversados com clareza, etapa por etapa."],
] as const;
export function Testimonials() {
  return <section className="bg-[#1F3A52] py-24 text-[#FAF8F5] md:py-28">
    <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-10 lg:grid-cols-[.78fr_1.22fr] lg:gap-20">
      <FadeIn><span className="text-[10px] font-semibold uppercase tracking-[.23em] text-[#D9C493]">TRANSPARÊNCIA, NA PRÁTICA</span><h2 className="section-title mt-5 text-[#FAF8F5]">Você participa de cada decisão.</h2><p className="mt-6 max-w-md text-sm leading-7 text-white/70">Nosso compromisso é mostrar, explicar e planejar com você. Atendimento humano e personalizado, com respeito ao seu tempo e às suas escolhas.</p></FadeIn>
      <div className="border-t border-white/20">{values.map(([Icon,title,text],i)=><FadeIn key={title} delay={i*.08}><article className="flex gap-5 border-b border-white/20 py-6 md:py-7"><span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D9C493]/45 text-[#D9C493]"><Icon size={19} strokeWidth={1.4}/></span><div className="flex-1"><div className="flex items-center justify-between"><h3 className="font-display text-2xl text-white">{title}</h3><Check size={16} className="text-[#D9C493]"/></div><p className="mt-2 max-w-lg text-xs leading-6 text-white/65">{text}</p></div></article></FadeIn>)}</div>
    </div>
  </section>;
}
