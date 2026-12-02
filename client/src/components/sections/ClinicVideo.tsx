import { useState } from "react";
import { ArrowUpRight, Camera, ListChecks } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { whatsappUrl } from "@/config/siteConfig";

const steps = [
  ["01", "Visão Ampliada em Tempo Real", "A câmera intra-oral captura imagens nítidas de cada dente e gengiva e projeta direto no monitor à sua frente, revelando detalhes invisíveis a olho nu."],
  ["02", "Explicação Clara, Sem Pressa", "O dentista mostra exatamente o que está acontecendo, explica as prioridades reais e alinha expectativas de forma honesta e compreensível."],
  ["03", "Decisão Segura no Seu Ritmo", "Com o diagnóstico visual em mãos, montamos um plano personalizado — respeitando seu tempo disponível e o seu orçamento."],
] as const;

export function ClinicVideo() {
  const [active, setActive] = useState(0);
  return <section id="camera" className="relative overflow-hidden bg-[#142738] py-24 text-[#FAF8F5] md:py-32">
    <div className="absolute -right-32 top-[-16rem] h-[38rem] w-[38rem] rounded-full border border-[#BFA06A]/15" /><div className="absolute -right-20 top-[-13rem] h-[32rem] w-[32rem] rounded-full border border-[#BFA06A]/10" />
    <div className="relative mx-auto max-w-7xl px-5 md:px-10">
      <div className="grid items-end gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <FadeIn><p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.24em] text-[#D9C493]"><span className="h-px w-9 bg-[#BFA06A]"/>A DIFERENÇA QUE VOCÊ VÊ</p><h2 className="max-w-xl font-display text-5xl font-medium leading-[.95] tracking-[-.035em] text-[#FAF8F5] md:text-7xl">O fim do “dentista no escuro”.</h2><p className="mt-6 max-w-lg text-sm leading-7 text-white/70 md:text-base">Durante a avaliação, você vê o próprio dente ampliado no monitor. O diagnóstico fica claro, compartilhado — e as decisões são construídas com você.</p>
          <div className="mt-10 hidden space-y-2 md:block" role="tablist" aria-label="Etapas da avaliação com câmera">{steps.map(([n,title],i)=><button key={n} role="tab" aria-selected={active===i} onClick={()=>setActive(i)} className={`flex w-full items-center gap-5 border-b border-white/15 py-5 text-left transition ${active===i?"text-[#D9C493]":"text-white/55 hover:text-white"}`}><span className="font-sans text-sm font-semibold tracking-[.12em]">{n}</span><span className="flex-1 text-sm font-medium">{title}</span><span className={`h-1.5 w-1.5 rounded-full ${active===i?"bg-[#D9C493]":"bg-transparent"}`}/></button>)}</div>
        </FadeIn>
        <FadeIn delay={.1} direction="left"><div className="relative overflow-hidden border border-white/10 bg-white/[.04] p-6 md:p-10">
          <div className="relative aspect-[1.1] overflow-hidden bg-[#1F3A52] md:aspect-[1.3]"><img src="/images/recepcao-marca.jpg" alt="Recepção da Arashiro Odontologia Integrada com a marca da clínica" loading="lazy" className="h-full w-full object-cover object-[50%_45%] opacity-80"/><div className="absolute inset-0 bg-gradient-to-t from-[#142738]/80 via-transparent to-transparent"/><div className="absolute left-5 top-5 flex items-center gap-2 bg-[#142738]/80 px-3 py-2 text-[9px] uppercase tracking-[.18em] text-[#D9C493]"><span className="h-1.5 w-1.5 rounded-full bg-[#D9C493]"/>Um cuidado próximo</div><div className="absolute bottom-5 left-5 right-5 flex items-end justify-between"><div><p className="text-[9px] uppercase tracking-[.2em] text-white/65">Arashiro Odontologia Integrada</p><p className="mt-1 font-display text-2xl italic text-white md:text-3xl">Você acompanha tudo.</p></div><Camera size={24} className="text-[#D9C493]" strokeWidth={1.4}/></div></div>
          <div className="mt-6 md:hidden">{steps.map(([n,title,text],i)=><div key={n} className="border-b border-white/15 last:border-0"><button onClick={()=>setActive(active===i?-1:i)} aria-expanded={active===i} className="flex w-full items-center gap-4 py-4 text-left"><span className="font-sans text-sm font-semibold tracking-[.1em] text-[#D9C493]">{n}</span><span className="flex-1 text-sm font-medium">{title}</span><span>{active===i?"−":"+"}</span></button>{active===i&&<p className="pb-5 pl-10 text-xs leading-6 text-white/65">{text}</p>}</div>)}</div>
          <div className="mt-7 hidden min-h-[118px] md:block" role="tabpanel" aria-live="polite"><p className="flex items-center gap-2 text-[9px] uppercase tracking-[.22em] text-[#D9C493]"><ListChecks size={15}/>{steps[active]?.[0]} / 03 · ETAPA</p><h3 className="mt-3 font-display text-2xl text-white">{steps[active]?.[1]}</h3><p className="mt-2 max-w-xl text-sm leading-6 text-white/65">{steps[active]?.[2]}</p></div>
        </div></FadeIn>
      </div>
      <FadeIn className="mt-10"><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 border-b border-[#BFA06A] pb-2 text-[10px] font-semibold uppercase tracking-[.16em] text-[#D9C493] hover:text-white">Quero fazer minha avaliação com câmera intra-oral <ArrowUpRight size={15}/></a></FadeIn>
    </div>
  </section>;
}
