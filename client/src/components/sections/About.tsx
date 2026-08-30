import { FadeIn } from "@/components/FadeIn";
import { Button } from "@/components/ui/button";

import Captura_de_Tela_2026_02_23_a_s_14_24_10 from "@assets/Captura de Tela 2026-02-23 às 14.24.10.png";

export function About() {
  return (
    <>
      {/* Stats + Mission Strip */}
      <section className="py-20 md:py-24 bg-[#F1EFEA] soft-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
            {/* Stats */}
            <div className="w-full lg:w-[40%] flex justify-center gap-3 md:gap-5">
              <div className="w-36 h-36 md:w-40 md:h-40 rounded-[28px] bg-[#1D1D1F] flex flex-col items-center justify-center text-center shadow-xl">
                <span className="text-4xl md:text-5xl font-medium tracking-[-0.06em] text-[#E8C79F]">+12</span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#FAFAF8]/70 mt-2">Anos de<br/>Experiência</span>
              </div>
              <div className="w-36 h-36 md:w-40 md:h-40 rounded-[28px] bg-[#B8753F] flex flex-col items-center justify-center text-center shadow-xl">
                <span className="text-4xl md:text-5xl font-medium tracking-[-0.06em] text-white">95%</span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-white/75 mt-2">Pacientes<br/>Satisfeitos</span>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden lg:block w-px h-24 bg-[#1D1D1F]/15 mx-12"></div>

            {/* Mission */}
            <div className="w-full lg:w-[60%] text-center lg:text-left">
              <span className="editorial-label mb-4 block">
                NOSSA MISSÃO
              </span>
              <h2 className="text-3xl md:text-4xl font-medium text-[#1D1D1F] mb-6 tracking-[-0.05em]">
                Na Nuráli Odontologia, nossa missão é simples:
              </h2>
               <p className="text-[#706E69] text-base md:text-lg leading-relaxed mb-8 max-w-2xl">
                Devolver saúde, estética e confiança através de um atendimento humanizado e tecnologia de ponta. Em Foz do Iguaçu – PR, estamos prontos para transformar o seu sorriso.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {["Atendimento personalizado", "Estrutura moderna", "Profissionais experientes", "Tratamentos seguros e eficazes"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-[#1D1D1F] font-medium text-sm">
                     <span className="text-[#B8753F]">+</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Why Choose Us */}
       <section id="about" className="py-28 md:py-36 bg-[#FAFAF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <FadeIn>
                <span className="editorial-label mb-4 block">
                  POR QUE NOS ESCOLHER
                </span>
                <h2 className="section-title text-[#1D1D1F] mb-12 max-w-xl">
                  Por Que Escolher a Nuráli Odontologia?
                </h2>
                
                <div className="space-y-0">
                  {[
                    { title: "Atendimento Personalizado", desc: "Cada sorriso é único. Seu plano de tratamento também." },
                    { title: "Profissionais Especializados", desc: "Equipe capacitada em implantes, ortodontia e estética dental." },
                    { title: "Ambiente Seguro e Acolhedor", desc: "Você será atendido com respeito, cuidado e transparência." },
                    { title: "Tecnologia e Precisão", desc: "Procedimentos planejados para máxima segurança e previsibilidade." }
                  ].map((item, i) => (
                    <div key={i} className="py-6 border-t border-[#1D1D1F]/12 first:border-t-0">
                      <div className="flex items-start gap-4">
                        <span className="text-[#B8753F] mt-1">+</span>
                        <div>
                          <h4 className="font-medium text-[#1D1D1F] text-base mb-1">{item.title}</h4>
                          <p className="text-[#706E69] text-sm leading-relaxed">{item.desc}</p>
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
                <div className="absolute -bottom-10 -left-10 bg-[#1D1D1F] border-l-[3px] border-[#E8C79F] p-8 shadow-xl max-w-xs hidden md:block">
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
       <section className="py-28 md:py-36 bg-[#FAFAF8]">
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
                 <h2 className="section-title text-[#1D1D1F] mb-8 max-w-xl">
                  Sua Jornada para um Sorriso Saudável
                </h2>
                 <p className="text-[#706E69] text-lg leading-relaxed mb-10">
                  Na Nuráli Odontologia, acreditamos que um sorriso saudável muda vidas. Nosso compromisso é proporcionar uma experiência tranquila, desde a primeira consulta até a finalização do tratamento.
                </p>
                <div className="flex flex-wrap gap-3 mb-12">
                  {[
                    "🌟 Planejamento Individualizado",
                    "🏥 Ambiente Seguro",
                    "🔒 Atendimento Confidencial",
                    "🕒 Horários Flexíveis",
                    "🤝 Equipe Humanizada"
                  ].map((tag) => (
                     <span key={tag} className="border border-[#1D1D1F]/15 text-[#706E69] rounded-full px-4 py-2 text-xs font-medium">
                       {tag.replace(/^[^ ]+ /, "")}
                    </span>
                  ))}
                </div>
                <Button
                  asChild
                   className="bg-[#1D1D1F] hover:bg-[#B8753F] text-white rounded-full px-8 py-6 uppercase tracking-[0.16em] text-[11px] font-semibold transition-all duration-300 shadow-lg"
                >
                  <a href="https://wa.me/5545991491003?text=Ol%C3%A1%2C%20vim%20pelo%20o%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o." target="_blank" rel="noopener noreferrer">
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
