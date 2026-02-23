import { FadeIn } from "@/components/FadeIn";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/PHOTO-2026-02-23-11-45-25_1771864497732.jpg";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Background Image with Dark Wash */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Clínica Nuráli Odontologia"
          className="w-full h-full object-cover object-[center_35%]"
        />
        <div className="absolute inset-0 from-[#2B2B2B]/75 to-[#2B2B2B]/40 bg-[#000000ad]"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <div className="flex flex-wrap gap-3 mb-8">
            <FadeIn delay={0.2}>
              <span className="bg-[#FAF8F4]/10 border border-[#FAF8F4]/35 text-[#FAF8F4] rounded-full px-4 py-1.5 text-xs uppercase tracking-widest backdrop-blur-sm">
                Recupere Sua Confiança
              </span>
            </FadeIn>
            <FadeIn delay={0.3}>
              <span className="bg-[#FAF8F4]/10 border border-[#FAF8F4]/35 text-[#FAF8F4] rounded-full px-4 py-1.5 text-xs uppercase tracking-widest backdrop-blur-sm">
                Volte a Sorrir Sem Medo
              </span>
            </FadeIn>
          </div>

          <FadeIn delay={0.4}>
            <h1 className="font-display text-5xl md:text-7xl text-[#FAF8F4] font-light leading-[1.1] mb-8">
              Seu Sorriso Começa Aqui
            </h1>
          </FadeIn>

          <FadeIn delay={0.6}>
            <p className="text-[#FAF8F4]/85 text-lg md:text-xl font-sans max-w-2xl mb-12 leading-relaxed">
              Recupere a segurança ao falar, sorrir e se alimentar. Se você precisa de implantes dentários, ortodontia, clareamento, extração ou atendimento clínico geral, nós estamos prontos para cuidar de você com excelência.
            </p>
          </FadeIn>

          <FadeIn delay={0.8}>
            <div className="relative inline-block group">
              {/* Rotating Light Border Container */}
              <div className="absolute -inset-[1px] rounded-full overflow-hidden pointer-events-none">
                <div className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_300deg,#C6A35A_360deg)] animate-border-spin opacity-70 group-hover:opacity-100 group-hover:duration-300"></div>
              </div>
              
              <Button
                asChild
                className="relative bg-[#2B2B2B]/40 hover:bg-[#C6A35A] text-[#FAF8F4] border border-[#C6A35A]/30 rounded-full px-10 py-7 uppercase tracking-widest text-sm font-semibold transition-all duration-500 backdrop-blur-md overflow-hidden"
              >
                <a href="https://wa.me/5545991491003?text=Ol%C3%A1%2C%20vim%20pelo%20o%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o." target="_blank" rel="noopener noreferrer">
                  Agendar Sua Avaliação →
                </a>
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
