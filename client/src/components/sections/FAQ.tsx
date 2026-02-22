import { FadeIn } from "@/components/FadeIn";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Como funciona a primeira avaliação?",
    answer: "Nossa primeira consulta é uma imersão na sua saúde bucal. Realizamos escaneamento digital, fotografias de alta resolução e um bate-papo detalhado para entender seus desejos e necessidades, criando um plano de tratamento sob medida.",
  },
  {
    question: "O procedimento de lentes de contato dói?",
    answer: "Não. Utilizamos técnicas minimamente invasivas e, quando necessário, anestesia computadorizada sem dor. O conforto do paciente é nossa prioridade absoluta durante todo o processo.",
  },
  {
    question: "Quanto tempo dura um tratamento com lentes de resina/porcelana?",
    answer: "A durabilidade depende muito dos cuidados do paciente, mas lentes de porcelana de alta qualidade podem durar de 10 a 15 anos, ou até mais, mantendo o brilho e a cor originais.",
  },
  {
    question: "A clínica aceita convênios?",
    answer: "Para manter nosso padrão de excelência, tempo dedicado e uso de materiais premium, operamos exclusivamente de forma particular. Fornecemos recibos e documentação para reembolso junto ao seu plano de saúde, caso ele possua essa modalidade.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 md:py-32 bg-muted/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6">
              Dúvidas <span className="italic text-secondary">Frequentes</span>
            </h2>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border/50">
                <AccordionTrigger className="font-display text-lg md:text-xl text-left hover:text-primary transition-colors py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-light leading-relaxed pb-6 text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeIn>
      </div>
    </section>
  );
}
