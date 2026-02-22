import { FadeIn } from "@/components/FadeIn";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Amanda Silveira",
    role: "Empresária",
    text: "O atendimento na Nuráli é impecável. Minha experiência com as lentes de contato foi além do que eu imaginava. O ambiente é chique, tranquilo e o resultado final me devolveu a autoestima.",
  },
  {
    name: "Roberto Campos",
    role: "Advogado",
    text: "Sempre tive medo de dentista, mas a equipe me deixou extremamente seguro. Fiz um implante e não senti dor alguma. Profissionalismo e técnica que justificam a escolha.",
  },
  {
    name: "Carolina Mendes",
    role: "Arquiteta",
    text: "Atenção aos detalhes em outro nível. O Dr. teve a paciência de planejar meu sorriso harmonicamente com meu rosto. Serviço verdadeiramente premium e diferenciado.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
            <span className="uppercase tracking-[0.2em] text-primary font-medium text-sm mb-4 block">
              Histórias de Sucesso
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6">
              O que dizem nossos <span className="italic text-secondary">pacientes</span>
            </h2>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <FadeIn key={item.name} delay={index * 0.2} direction="up">
              <div className="bg-muted/30 p-10 h-full flex flex-col relative before:absolute before:top-0 before:left-0 before:w-1 before:h-0 hover:before:h-full before:bg-primary before:transition-all before:duration-500">
                <div className="flex gap-1 mb-6 text-primary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-foreground/80 font-light leading-relaxed italic mb-8 flex-grow">
                  "{item.text}"
                </p>
                <div>
                  <h4 className="font-display text-lg font-medium text-foreground">{item.name}</h4>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mt-1">{item.role}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
