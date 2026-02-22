import { FadeIn } from "@/components/FadeIn";
import { ArrowRight } from "lucide-react";

const treatments = [
  {
    title: "Lentes de Contato Dental",
    description: "Laminados cerâmicos ultrafinos que transformam o formato e a cor dos dentes com naturalidade ímpar.",
    icon: "✨",
  },
  {
    title: "Implantes Dentários",
    description: "Reabilitação segura e definitiva para substituir dentes perdidos, devolvendo função e estética.",
    icon: "🦷",
  },
  {
    title: "Harmonização Orofacial",
    description: "Procedimentos estéticos como Botox e preenchedores para equilibrar e rejuvenescer os traços da face.",
    icon: "💫",
  },
  {
    title: "Ortodontia Invisível",
    description: "Alinhadores transparentes (Invisalign) que corrigem o sorriso de forma discreta e confortável.",
    icon: "🌟",
  },
  {
    title: "Clareamento a Laser",
    description: "Técnicas avançadas para devolver a brancura e luminosidade aos dentes com segurança e sem dor.",
    icon: "💎",
  },
  {
    title: "Reabilitação Oral",
    description: "Tratamentos complexos que restauram a saúde bucal completa com durabilidade e perfeição.",
    icon: "👑",
  },
];

export function Treatments() {
  return (
    <section id="treatments" className="py-24 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
            <span className="uppercase tracking-[0.2em] text-primary font-medium text-sm mb-4 block">
              Nossas Especialidades
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6">
              Tratamentos <span className="italic text-secondary">Exclusivos</span>
            </h2>
            <p className="text-foreground/70 font-light text-lg text-balance">
              Protocolos personalizados que unem ciência, arte e as melhores tecnologias do mundo para lapidar o seu melhor sorriso.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {treatments.map((treatment, index) => (
            <FadeIn key={treatment.title} delay={index * 0.1} direction="up">
              <div className="group bg-card p-10 h-full border border-border/50 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-500 rounded-sm flex flex-col">
                <div className="text-4xl mb-6 bg-muted/50 w-16 h-16 flex items-center justify-center rounded-full group-hover:scale-110 group-hover:bg-primary/10 transition-transform duration-500">
                  {treatment.icon}
                </div>
                <h3 className="font-display text-xl font-medium text-foreground mb-4 group-hover:text-primary transition-colors">
                  {treatment.title}
                </h3>
                <p className="text-muted-foreground font-light leading-relaxed flex-grow">
                  {treatment.description}
                </p>
                <div className="mt-8 flex items-center text-sm font-medium uppercase tracking-wider text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  <span className="mr-2">Agendar Avaliação</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
