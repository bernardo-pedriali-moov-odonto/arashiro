import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { whatsappUrl } from "@/config/siteConfig";

export function Hero() {
  return (
    <section id="hero" className="relative isolate flex min-h-svh items-center overflow-hidden bg-[#142738] pb-16 pt-36 md:pb-20 md:pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <img
          src="/images/consultorio-monitor.jpg"
          alt=""
          loading="eager"
          width={768}
          height={1024}
          className="h-full w-full object-cover object-[50%_45%]"
        />
        <div className="absolute inset-0 bg-[#142738]/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#142738]/70 via-[#142738]/30 to-transparent" />
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-5 md:px-10">
        <FadeIn>
          <p className="mb-6 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[.23em] text-[#F7E8C6]">
            <span className="h-px w-10 shrink-0 bg-[#BFA06A]" />
            MAIS DE 20 ANOS DE ODONTOLOGIA INTEGRADA
          </p>
        </FadeIn>
        <FadeIn delay={.08}>
          <h1 className="max-w-[1000px] font-display text-[clamp(3.1rem,6.6vw,6.4rem)] font-medium leading-[.98] tracking-[-.045em] text-[#FAF8F5]">
            Veja seu diagnóstico na tela <span className="italic text-[#F7E8C6]">e resolva tudo no mesmo lugar.</span>
          </h1>
        </FadeIn>
        <FadeIn delay={.16}>
          <p className="mt-7 max-w-xl text-sm leading-7 text-[#FAF8F5]/90 md:text-base">
            Com câmera intra-oral de alta definição e um especialista dedicado para cada área, você entende cada detalhe do seu tratamento com transparência, conforto e cuidado humanizado.
          </p>
        </FadeIn>
        <FadeIn delay={.24} className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#F7E8C6] px-7 text-[10px] font-semibold uppercase tracking-[.13em] text-[#142738] transition hover:bg-[#FAF8F5]">
            Agendar Avaliação <ArrowUpRight size={15} />
          </a>
          <a href="#camera" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-[#FAF8F5]/60 px-7 text-[10px] font-semibold uppercase tracking-[.13em] text-[#FAF8F5] transition hover:bg-white/10">
            Conhecer a Câmera <ArrowDown size={14} />
          </a>
        </FadeIn>
        <FadeIn delay={.3}>
          <div className="mt-10 grid max-w-[580px] grid-cols-3 border-y border-white/25 py-5">
            {[["+20 anos", "de experiência"], ["Alta definição", "diagnóstico visual"], ["Tudo em um lugar", "equipe integrada"]].map(([title, description], i) => (
              <div key={title} className={`px-3 first:pl-0 ${i ? "border-l border-white/25 pl-4 md:pl-6" : ""}`}>
                <p className="font-sans text-sm font-semibold tracking-tight text-[#F7E8C6] md:text-base">{title}</p>
                <p className="mt-1 text-[9px] leading-4 text-[#FAF8F5]/80 md:text-[10px]">{description}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
