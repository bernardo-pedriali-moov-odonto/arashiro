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
    <section id="testimonials" className="py-24 md:py-32 bg-[#2B2B2B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
            <span className="uppercase tracking-[0.2em] text-[#C6A35A] font-medium text-xs mb-4 block">
              DEPOIMENTOS
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-[#FAF8F4] mb-6">
              O Que Nossos Pacientes Dizem
            </h2>
            <p className="text-[#CFCAC3] font-light text-lg">
              Um atendimento que transforma vidas e devolve sorrisos.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <FadeIn key={item.name} delay={index * 0.2} direction="up">
              <div className="bg-[#FAF8F4]/5 border border-[#FAF8F4]/10 p-10 h-full flex flex-col rounded-[16px] hover:border-[#C6A35A]/30 transition-all duration-300">
                <div className="flex gap-1 mb-4 text-[#C6A35A]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-current" />
                  ))}
                </div>
                <span className="text-[#C6A35A] text-[10px] uppercase tracking-widest mb-4 block">
                  {item.tag}
                </span>
                <p className="text-[#FAF8F4]/80 font-serif italic leading-relaxed mb-8 flex-grow">
                  "{item.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#C6A35A]/20 flex items-center justify-center font-display text-[#C6A35A]">
                    {item.name[0]}
                  </div>
                  <div>
                    <h4 className="font-display text-lg text-[#FAF8F4]">{item.name}</h4>
                    <p className="text-[11px] text-[#CFCAC3] uppercase tracking-widest">{item.role}</p>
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
