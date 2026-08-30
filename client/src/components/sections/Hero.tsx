import { FadeIn } from "@/components/FadeIn";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/Um-novo-conceito-em-consultorio-clean-Rianne-de-Sa-arquite-em_1788119860738.webp";

export function Hero() {
  return (
    <section
      id="hero"
      data-nav-theme="dark"
      className="sticky top-0 z-0 flex h-screen min-h-[680px] items-end overflow-hidden bg-[#1D1D1F] pt-20"
    >
      {/* Background Image with Dark Wash */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Ambiente do Studio Viana Frascino Odontologia Digital"
          className="w-full h-full object-cover object-[center_35%] saturate-[0.72]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(12,12,13,0.82)_0%,rgba(12,12,13,0.2)_42%,rgba(12,12,13,0.04)_76%)]"></div>
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-end px-4 pb-8 pt-28 sm:px-6 md:pb-12 lg:px-8">
        <div className="flex w-full flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="max-w-4xl">
            <FadeIn delay={0.05}>
              <span className="mb-4 block text-[10px] font-semibold uppercase tracking-[0.24em] text-white/75">
                Studio Viana Frascino · Desde 2011
              </span>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h1 className="mb-3 max-w-4xl text-[clamp(2.7rem,4.8vw,4.8rem)] font-medium leading-[0.94] tracking-[-0.065em] text-white">
                Cuidar do seu sorriso pode ser uma experiência de <span className="display-serif italic font-light text-[#D7C4BE]">bem-estar.</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.15}>
              <p className="max-w-2xl font-sans text-sm leading-relaxed text-white/78 md:text-base">
                Odontologia digital, precisão e atenção genuína para uma jornada mais leve, personalizada e humana.
              </p>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} className="shrink-0">
            <Button
              asChild
              className="rounded-full border border-white/40 bg-white px-7 py-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1D1D1F] shadow-[0_12px_32px_rgba(0,0,0,0.18)] transition-all duration-300 hover:border-[#AEA3A0] hover:bg-[#AEA3A0] hover:text-white"
            >
              <a href="https://wa.me/5545991491003?text=Ol%C3%A1%2C%20vim%20pelo%20o%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o." target="_blank" rel="noopener noreferrer">
                Agendar avaliação
              </a>
            </Button>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
