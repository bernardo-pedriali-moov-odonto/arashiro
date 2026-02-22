import { FadeIn } from "@/components/FadeIn";

export function About() {
  return (
    <>
      {/* Stats + Mission Strip */}
      <section className="py-20 bg-[#F2EDE4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
            {/* Stats */}
            <div className="w-full lg:w-[40%] flex justify-center gap-8">
              <div className="w-40 h-40 rounded-full bg-[#2B2B2B] flex flex-col items-center justify-center text-center shadow-lg">
                <span className="font-display text-4xl text-[#C6A35A]">+12</span>
                <span className="text-[10px] uppercase tracking-wider text-[#FAF8F4] mt-2">Anos de<br/>Experiência</span>
              </div>
              <div className="w-40 h-40 rounded-full bg-[#2B2B2B] flex flex-col items-center justify-center text-center shadow-lg">
                <span className="font-display text-4xl text-[#C6A35A]">95%</span>
                <span className="text-[10px] uppercase tracking-wider text-[#FAF8F4] mt-2">Pacientes<br/>Satisfeitos</span>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden lg:block w-[1px] h-20 bg-[#C6A35A]/40 mx-12"></div>

            {/* Mission */}
            <div className="w-full lg:w-[60%] text-center lg:text-left">
              <span className="uppercase tracking-[0.1em] text-[11px] text-[#C6A35A] font-medium mb-4 block">
                NOSSA MISSÃO
              </span>
              <h2 className="font-display text-3xl text-[#2B2B2B] mb-6">
                Na Unionn Odontologia, nossa missão é simples:
              </h2>
              <p className="text-[#6F6B64] text-lg leading-relaxed mb-8">
                Devolver saúde, estética e confiança através de um atendimento humanizado e tecnologia de ponta. Em Sarandi – PR, estamos prontos para transformar o seu sorriso.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {["Atendimento personalizado", "Estrutura moderna", "Profissionais experientes", "Tratamentos seguros e eficazes"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-[#2B2B2B] font-semibold text-sm">
                    <span className="text-[#C6A35A]">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-24 md:py-32 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <FadeIn>
                <span className="uppercase tracking-[0.2em] text-[#C6A35A] font-medium text-sm mb-4 block">
                  POR QUE NOS ESCOLHER
                </span>
                <h2 className="font-display text-4xl md:text-5xl text-[#2B2B2B] mb-12">
                  Por Que Escolher a Unionn Odontologia?
                </h2>
                
                <div className="space-y-0">
                  {[
                    { title: "Atendimento Personalizado", desc: "Cada sorriso é único. Seu plano de tratamento também." },
                    { title: "Profissionais Especializados", desc: "Equipe capacitada em implantes, ortodontia e estética dental." },
                    { title: "Ambiente Seguro e Acolhedor", desc: "Você será atendido com respeito, cuidado e transparência." },
                    { title: "Tecnologia e Precisão", desc: "Procedimentos planejados para máxima segurança e previsibilidade." }
                  ].map((item, i) => (
                    <div key={i} className="py-6 border-t border-[#CFCAC3] first:border-t-0">
                      <div className="flex items-start gap-4">
                        <span className="text-[#C6A35A] mt-1">✓</span>
                        <div>
                          <h4 className="font-serif text-[#2B2B2B] text-lg mb-1">{item.title}</h4>
                          <p className="text-[#6F6B64] text-sm leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            <div className="relative">
              <FadeIn direction="left">
                <div className="relative aspect-[3/4] rounded-[12px] overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1000&auto=format&fit=crop"
                    alt="Clinic Professional"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating Quote Card */}
                <div className="absolute -bottom-10 -left-10 bg-[#FAF8F4] border-l-[3px] border-[#C6A35A] p-8 shadow-xl max-w-xs hidden md:block">
                  <p className="font-display italic text-2xl text-[#2B2B2B]">
                    "Transforme sua autoestima. Seu novo sorriso começa hoje."
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
