import { FadeIn } from "@/components/FadeIn";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Amanda Silveira",
    role: "Paciente de Lentes de Contato",
    text: "Eu tinha vergonha de sorrir por causa dos meus dentes. Hoje, graças à Nuráli, voltei a sorrir nas fotos e no trabalho.",
    tag: "Um atendimento que transforma"
  },
  {
    name: "Roberto Campos",
    role: "Paciente de Implantes",
    text: "Sempre tive medo de dentista, mas a equipe me deixou extremamente seguro. Fiz um implante e não senti dor alguma. Profissionalismo excepcional.",
    tag: "Segurança em cada etapa"
  },
  {
    name: "Carolina Mendes",
    role: "Paciente de Harmonização",
    text: "Atenção aos detalhes em outro nível. A Dra. teve a paciência de planejar meu sorriso harmonicamente com meu rosto. Serviço verdadeiramente premium.",
    tag: "Resultados que encantam"
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-28 md:py-36 bg-[#1D1D1F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
             <span className="text-[#E8C79F] text-[10px] font-semibold uppercase tracking-[0.24em] mb-4 block">
              DEPOIMENTOS
            </span>
             <h2 className="section-title text-white mb-6">
              O Que Nossos Pacientes Dizem
            </h2>
             <p className="text-white/60 text-lg">
              Um atendimento que transforma vidas e devolve sorrisos.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <FadeIn key={item.name} delay={index * 0.2} direction="up">
               <div className="bg-white/[0.04] border border-white/10 p-8 md:p-10 h-full flex flex-col rounded-[22px] hover:bg-white/[0.07] hover:border-[#E8C79F]/40 transition-all duration-300">
                 <div className="flex gap-1 mb-6 text-[#E8C79F]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-current" />
                  ))}
                </div>
                 <span className="text-[#E8C79F] text-[10px] uppercase tracking-[0.18em] mb-4 block">
                  {item.tag}
                </span>
                 <p className="text-white/75 display-serif italic text-xl leading-relaxed mb-8 flex-grow">
                  "{item.text}"
                </p>
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full bg-[#B8753F]/30 flex items-center justify-center font-medium text-[#E8C79F]">
                    {item.name[0]}
                  </div>
                  <div>
                     <h4 className="font-medium text-lg text-white">{item.name}</h4>
                     <p className="text-[11px] text-white/45 uppercase tracking-[0.14em]">{item.role}</p>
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
