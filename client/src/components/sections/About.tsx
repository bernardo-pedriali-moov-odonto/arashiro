import { FadeIn } from "@/components/FadeIn";
import { Button } from "@/components/ui/button";

import Captura_de_Tela_2026_02_23_a_s_14_24_10 from "@assets/Captura de Tela 2026-02-23 às 14.24.10.png";
import blancheIcon from "@assets/instituto-blanche-icon.png";

export function AboutMission() {
  return (
    <section data-nav-theme="light" className="relative z-10 py-20 md:py-24 frosted-glass">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
          {/* Stats */}
          <div className="w-full lg:w-[40%] flex justify-center gap-3 md:gap-5">
            <div className="w-36 h-36 md:w-40 md:h-40 rounded-[28px] bg-[#07285A] flex flex-col items-center justify-center text-center shadow-xl">
              <span className="text-4xl md:text-5xl font-medium tracking-[-0.06em] text-[#F9D27A]">2011</span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-white/75 mt-2">Desde<br/>o início</span>
            </div>
            <div className="w-36 h-36 md:w-40 md:h-40 rounded-[28px] bg-[#F9D27A] flex flex-col items-center justify-center text-center shadow-xl">
              <img
                src={blancheIcon}
                alt="Símbolo do Instituto Blanche"
                className="h-16 w-16 object-contain md:h-20 md:w-20"
              />
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#07285A]/75 mt-2">Cuidado<br/>personalizado</span>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-px h-24 bg-[#07285A]/15 mx-12"></div>

          {/* Mission */}
          <div className="w-full lg:w-[60%] text-center lg:text-left">
            <span className="editorial-label mb-4 block">
              NOSSA MISSÃO
            </span>
            <h2 className="text-3xl md:text-4xl font-medium text-[#07285A] mb-6 tracking-[-0.05em]">
              Unimos bem-estar e precisão:
            </h2>
            <p className="text-[#07285A]/75 text-base md:text-lg leading-relaxed mb-8 max-w-2xl">
              Um atendimento acolhedor, conduzido por tecnologia digital e por uma equipe que entende que cada pessoa merece uma jornada única.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {["Experiência desde 2011", "Tecnologia digital", "Cuidado personalizado", "Bem-estar em cada etapa"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-[#07285A] font-medium text-sm">
                  <span className="text-[#F9D27A]">+</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <>
      {/* Why Choose Us */}
       <section id="about" data-nav-theme="light" className="relative z-10 py-28 md:py-36 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <FadeIn>
                <span className="editorial-label mb-4 block">
                  POR QUE NOS ESCOLHER
                </span>
                <h2 className="section-title text-[#07285A] mb-12 max-w-xl">
                  Uma nova forma de viver a odontologia.
                </h2>
                
                <div className="space-y-0">
                  {[
                     { title: "Experiência personalizada", desc: "Cada encontro é pensado para entender você, seu tempo e seus objetivos." },
                     { title: "Tecnologia que acolhe", desc: "Recursos digitais para diagnósticos mais claros e decisões mais seguras." },
                     { title: "Precisão em cada detalhe", desc: "Planejamento cuidadoso para resultados naturais e previsíveis." },
                     { title: "Bem-estar como prioridade", desc: "Um ambiente tranquilo para tornar o cuidado mais leve." }
                  ].map((item, i) => (
                    <div key={i} className="py-6 border-t border-[#07285A]/15 first:border-t-0">
                      <div className="flex items-start gap-4">
                        <span className="text-[#F9D27A] mt-1">+</span>
                        <div>
                          <h4 className="font-medium text-[#07285A] text-base mb-1">{item.title}</h4>
                          <p className="text-[#07285A]/75 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            <div className="relative">
              <FadeIn direction="left">
                <div className="relative aspect-[3/4] rounded-[28px] overflow-hidden shadow-2xl">
                  <img
                    src={Captura_de_Tela_2026_02_23_a_s_14_24_10}
                    alt="Clinic Professional"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating Quote Card */}
                <div className="absolute -bottom-10 -left-10 bg-[#07285A] border-l-[3px] border-[#F9D27A] p-8 shadow-xl max-w-xs hidden md:block">
                  <p className="display-serif italic text-2xl text-white">
                    "Transforme sua autoestima. Seu novo sorriso começa hoje."
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
      {/* Journey Section */}
        <section data-nav-theme="light" className="relative z-10 py-28 md:py-36 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1 relative">
              <FadeIn direction="right">
                 <div className="relative aspect-[4/3] rounded-[28px] overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1000&auto=format&fit=crop"
                    alt="Dentist interacting with patient"
                    className="w-full h-full object-cover"
                  />
                </div>
              </FadeIn>
            </div>
            <div className="order-1 lg:order-2">
              <FadeIn>
                 <span className="editorial-label mb-4 block">
                  SUA JORNADA
                </span>
                 <h2 className="section-title text-[#07285A] mb-8 max-w-xl">
                  Sua Jornada para um Sorriso Saudável
                </h2>
                 <p className="text-[#07285A]/75 text-lg leading-relaxed mb-10">
                   No Instituto Blanche, acreditamos que cuidar do sorriso pode ser uma experiência de bem-estar. Nosso compromisso é acompanhar você com tecnologia, precisão e atenção genuína.
                </p>
                <div className="flex flex-wrap gap-3 mb-12">
                  {[
                     "Planejamento individualizado",
                     "Ambiente acolhedor",
                     "Tecnologia de precisão",
                     "Atendimento personalizado",
                     "Jornada humanizada"
                  ].map((tag) => (
                     <span key={tag} className="border border-[#07285A]/20 text-[#07285A]/75 rounded-full px-4 py-2 text-xs font-medium">
                       {tag.replace(/^[^ ]+ /, "")}
                    </span>
                  ))}
                </div>
                <Button
                  asChild
                   className="bg-[#F9D27A] hover:bg-[#07285A] text-[#07285A] hover:text-white rounded-full px-8 py-6 uppercase tracking-[0.16em] text-[11px] font-semibold transition-all duration-300 shadow-lg"
                >
                   <a href="https://wa.me/5541992438487?text=Ol%C3%A1%2C%20vim%20pelo%20o%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o." target="_blank" rel="noopener noreferrer">
                    Solicitar uma Avaliação →
                  </a>
                </Button>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
