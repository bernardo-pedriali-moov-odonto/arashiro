import { FadeIn } from "@/components/FadeIn";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/Gemini_Generated_Image_9ckjf19ckjf19ckj_1788126812189.jpeg";

export function Hero() {
  return (
    <section
      id="hero"
      data-nav-theme="dark"
      className="sticky top-0 z-0 flex h-screen min-h-[680px] items-end overflow-hidden bg-[#07285A] pt-20"
    >
      {/* Background Image with Dark Wash */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Ambiente do Instituto Blanche Medicina e Odontologia"
          className="w-full h-full object-cover object-[center_35%] saturate-[0.72]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(7,40,90,0.9)_0%,rgba(7,40,90,0.3)_48%,rgba(7,40,90,0.08)_76%)]"></div>
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-end px-4 pb-8 pt-28 sm:px-6 md:pb-12 lg:px-8">
        <div className="flex w-full flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="max-w-4xl">
            <FadeIn delay={0.05}>
              <span className="mb-4 block text-[10px] font-semibold uppercase tracking-[0.24em] text-white/75">
                Instituto Blanche · Medicina e Odontologia
              </span>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h1 className="mb-3 max-w-4xl text-[clamp(2.7rem,4.8vw,4.8rem)] font-medium leading-[0.94] tracking-[-0.065em] text-white">
                Cuidar do seu sorriso pode ser uma experiência de <span className="display-serif italic font-light text-[#F9D27A]">bem-estar.</span>
              </h1>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} className="shrink-0">
            <Button
              asChild
              className="rounded-full border border-[#F9D27A] bg-[#F9D27A] px-7 py-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#07285A] shadow-[0_12px_32px_rgba(7,40,90,0.18)] transition-all duration-300 hover:border-white hover:bg-white"
            >
              <a href="https://wa.me/5541992438487?text=Ol%C3%A1%2C%20vim%20pelo%20o%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o." target="_blank" rel="noopener noreferrer">
                Agendar avaliação
              </a>
            </Button>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
