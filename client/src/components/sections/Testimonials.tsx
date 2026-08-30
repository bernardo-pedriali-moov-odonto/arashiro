import { FadeIn } from "@/components/FadeIn";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Amanda Silveira",
    role: "Paciente de Lentes de Contato",
    text: "Desde a primeira conversa, me senti acolhida. Tudo foi explicado com calma e o resultado ficou natural, exatamente como eu imaginava.",
    tag: "Uma experiência leve"
  },
  {
    name: "Roberto Campos",
    role: "Paciente de Implantes",
    text: "A tecnologia fez toda a diferença no meu planejamento. Tive segurança para decidir e acompanhamento próximo em cada etapa.",
    tag: "Precisão e confiança"
  },
  {
    name: "Carolina Mendes",
    role: "Paciente de Harmonização",
    text: "O Instituto Blanche entende que o tratamento é também uma experiência. O cuidado e a atenção aos detalhes aparecem em tudo.",
    tag: "Cuidado genuíno"
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" data-nav-theme="dark" className="bg-[#07285A] py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
             <span className="text-white/85 text-[10px] font-semibold uppercase tracking-[0.24em] mb-4 block">
              DEPOIMENTOS
            </span>
             <h2 className="section-title text-white mb-6">
              O Que Nossos Pacientes Dizem
            </h2>
              <p className="text-white/85 text-lg">
               O cuidado aparece nos detalhes.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <FadeIn key={item.name} delay={index * 0.2} direction="up">
               <div className="bg-white/[0.12] border border-white/25 p-8 md:p-10 h-full flex flex-col rounded-[22px] hover:bg-white/[0.18] hover:border-white/45 transition-all duration-300">
                 <div className="flex gap-1 mb-6 text-[#F9D27A]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-current" />
                  ))}
                </div>
                  <span className="text-[#F9D27A] text-[10px] uppercase tracking-[0.18em] mb-4 block">
                  {item.tag}
                </span>
                  <p className="text-white/95 display-serif italic text-xl leading-relaxed mb-8 flex-grow">
                  "{item.text}"
                </p>
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#F9D27A] flex items-center justify-center font-medium text-[#07285A]">
                    {item.name[0]}
                  </div>
                  <div>
                     <h4 className="font-medium text-lg text-white">{item.name}</h4>
                      <p className="text-[11px] text-white/75 uppercase tracking-[0.14em]">{item.role}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
