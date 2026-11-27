import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { whatsappUrl } from "@/config/siteConfig";

export function Hero() {
  return <section id="hero" className="relative overflow-hidden bg-[#FAF8F5] pb-16 pt-8 md:pb-24 md:pt-12">
    <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-10 lg:grid-cols-[.95fr_1.05fr] lg:gap-16">
      <div className="relative z-10">
        <FadeIn><p className="mb-6 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[.23em] text-[#1F3A52]"><span className="h-px w-10 bg-[#BFA06A]" />MAIS DE 20 ANOS DE ODONTOLOGIA INTEGRADA</p></FadeIn>
        <FadeIn delay={.08}><h1 className="max-w-[680px] font-display text-[clamp(3.1rem,6.6vw,6.4rem)] font-medium leading-[.91] tracking-[-.045em] text-[#142738]">Veja seu diagnóstico na tela <span className="italic text-[#A68650]">e resolva tudo no mesmo lugar.</span></h1></FadeIn>
        <FadeIn delay={.16}><p className="mt-7 max-w-xl text-sm leading-7 text-[#6B655E] md:text-base">Com câmera intra-oral de alta definição e um especialista dedicado para cada área, você entende cada detalhe do seu tratamento com transparência, conforto e cuidado humanizado.</p></FadeIn>
        <FadeIn delay={.24} className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#1F3A52] px-7 text-[10px] font-semibold uppercase tracking-[.13em] text-[#FAF8F5] transition hover:bg-[#142738]">Agendar Avaliação no WhatsApp <ArrowUpRight size={15} /></a>
          <a href="#camera" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-[#1F3A52]/30 px-7 text-[10px] font-semibold uppercase tracking-[.13em] text-[#1F3A52] transition hover:bg-[#F1ECE4]">Conhecer a Câmera <ArrowDown size={14} /></a>
        </FadeIn>
        <FadeIn delay={.3}><div className="mt-10 grid max-w-[580px] grid-cols-3 border-y border-[#E3DDD3] py-5">
          {[["+20 anos", "de experiência"], ["Alta definição", "diagnóstico visual"], ["Tudo em um lugar", "equipe integrada"]].map(([a,b],i)=><div key={a} className={`px-3 first:pl-0 ${i ? "border-l border-[#E3DDD3] pl-4 md:pl-6" : ""}`}><p className="font-display text-lg font-semibold text-[#1F3A52] md:text-xl">{a}</p><p className="mt-1 text-[9px] leading-4 text-[#6B655E] md:text-[10px]">{b}</p></div>)}
        </div></FadeIn>
      </div>
      <FadeIn delay={.13} direction="left">
        <div className="relative mx-auto w-full max-w-[660px] lg:ml-auto">
          <div className="bg-[#E6DED2]">
            <img src="/images/consultorio-monitor.jpg" alt="Consultório da Arashiro com monitor para acompanhar a avaliação" loading="eager" width={768} height={1024} className="block h-auto w-full object-contain" />
          </div>
          <div className="absolute right-0 top-8 hidden -rotate-3 border border-white/50 bg-[#1F3A52] px-4 py-3 text-[9px] uppercase tracking-[.18em] text-[#FAF8F5] shadow-lg sm:block">Olhar de perto. Decidir com clareza.</div>
        </div>
      </FadeIn>
    </div>
  </section>;
}
