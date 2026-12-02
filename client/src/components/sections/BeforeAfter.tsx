import { FadeIn } from "@/components/FadeIn";
import { Clock3, WalletCards, ScanEye } from "lucide-react";

const concerns = [
  ["01", Clock3, "Tempo de Tratamento", "Ter cada especialista na mesma clínica elimina idas e vindas desnecessárias. Seu cronograma é integrado e pensado para otimizar suas visitas."],
  ["02", ScanEye, "Expectativa Real", "Nada de jargões confusos ou promessas vagas. Com a câmera intra-oral e atendimento humanizado, você vê o ponto de partida e acompanha cada avanço."],
  ["03", WalletCards, "Planejamento Financeiro Acessível", "Após a avaliação completa, apresentamos um orçamento transparente e organizado por etapas — justo, acessível e sem surpresas no meio do caminho."],
] as const;

export function BeforeAfter() {
  return <section id="como-funciona" className="bg-[#F1ECE4] py-24 md:py-32">
    <div className="mx-auto max-w-7xl px-5 md:px-10">
      <FadeIn className="mb-12 max-w-2xl md:mb-16"><span className="editorial-label">SEM SURPRESAS</span><h2 className="section-title mt-5 text-[#142738]">Cuidar também é <span className="display-serif italic text-[#A68650]">tirar dúvidas do caminho.</span></h2></FadeIn>
      <div className="grid border-y border-[#1F3A52]/20 md:grid-cols-3">{concerns.map(([num,Icon,title,text],i)=><FadeIn key={num} delay={i*.1}><article className={`min-h-[260px] py-8 md:px-8 md:py-10 ${i ? "border-t border-[#1F3A52]/20 md:border-l md:border-t-0" : "md:pr-8"}`}><div className="flex items-center justify-between"><span className="font-sans text-2xl font-light italic tracking-[.06em] text-[#BFA06A]">{num}</span><Icon size={22} strokeWidth={1.35} className="text-[#1F3A52]"/></div><h3 className="mt-8 font-display text-2xl font-semibold text-[#142738]">{title}</h3><p className="mt-3 text-sm leading-7 text-[#6B655E]">{text}</p></article></FadeIn>)}</div>
    </div>
  </section>;
}
