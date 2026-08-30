import { FadeIn } from "@/components/FadeIn";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/PHOTO-2026-02-23-11-45-25_1771864497732.jpg";

export function Hero() {
  return (
    <section
      id="hero"
      className="sticky top-0 z-0 relative min-h-[720px] h-screen flex items-center overflow-hidden pt-20 bg-[#1D1D1F]"
    >
      {/* Background Image with Dark Wash */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Ambiente do Studio Viana Frascino Odontologia Digital"
          className="w-full h-full object-cover object-[center_35%] saturate-[0.72]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,12,13,0.86)_0%,rgba(12,12,13,0.46)_52%,rgba(12,12,13,0.18)_100%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(12,12,13,0.62)_0%,transparent_42%)]"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl pt-10 md:pt-0">
          <div className="flex flex-wrap gap-3 mb-8">
            <FadeIn delay={0.05}>
               <span className="border border-white/30 text-white/85 rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] backdrop-blur-sm">
                 Desde 2011
              </span>
            </FadeIn>
            <FadeIn delay={0.1}>
               <span className="border border-white/30 text-white/85 rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] backdrop-blur-sm">
                 Odontologia digital
              </span>
            </FadeIn>
          </div>

          <FadeIn delay={0.15}>
            <h1 className="text-[clamp(3.5rem,8vw,7.4rem)] text-white font-medium leading-[0.94] tracking-[-0.07em] max-w-4xl mb-8">
              Cuidar do seu sorriso pode ser uma experiência de <span className="display-serif italic font-light text-[#D7C4BE]">bem-estar.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-white/80 text-base md:text-lg font-sans max-w-xl mb-10 leading-relaxed">
              Diagnósticos mais assertivos, tecnologia de precisão e atenção genuína para uma jornada odontológica mais leve, personalizada e humana.
            </p>
          </FadeIn>

          <FadeIn delay={0.25}>
            <Button
              asChild
              className="bg-white text-[#1D1D1F] hover:bg-[#AEA3A0] hover:text-white border-0 rounded-full px-8 py-6 uppercase tracking-[0.16em] text-[11px] font-semibold transition-all duration-300 shadow-[0_12px_32px_rgba(0,0,0,0.2)]"
            >
              <a href="https://wa.me/5545991491003?text=Ol%C3%A1%2C%20vim%20pelo%20o%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o." target="_blank" rel="noopener noreferrer">
                Agendar Sua Avaliação →
              </a>
            </Button>
          </FadeIn>
        </div>
        <div className="absolute bottom-8 left-4 sm:left-6 lg:left-8 right-4 sm:right-6 lg:right-8 flex items-end justify-between text-white/60">
          <span className="text-[10px] uppercase tracking-[0.24em]">Odontologia digital · Desde 2011</span>
          <a href="#about" className="hidden md:flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] hover:text-white transition-colors">
            Conheça o Studio <span className="h-8 w-px bg-white/40"></span>
          </a>
        </div>
      </div>
    </section>
  );
}
