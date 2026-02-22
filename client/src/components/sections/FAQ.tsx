import { FadeIn } from "@/components/FadeIn";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Vocês fazem implantes dentários?",
    answer: "Sim, somos especialistas em reabilitação oral com implantes de alta tecnologia, garantindo segurança e naturalidade.",
  },
  {
    question: "A clínica atende ortodontia?",
    answer: "Sim, oferecemos desde aparelhos convencionais até os modernos alinhadores invisíveis para um tratamento discreto.",
  },
  {
    question: "Como funciona o clareamento dental?",
    answer: "Realizamos clareamento de consultório e supervisionado, utilizando géis de alta performance para resultados rápidos e duradouros.",
  },
  {
    question: "Qual o valor da consulta de avaliação?",
    answer: "Os valores são passados após uma breve triagem inicial. Entre em contato pelo WhatsApp para agendar sua conversa.",
  },
  {
    question: "Vocês atendem convênio?",
    answer: "Atendemos de forma particular para garantir o tempo e a qualidade premium que seu sorriso merece, mas emitimos documentação para reembolso.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 md:py-32 bg-[#F2EDE4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <FadeIn>
            <span className="uppercase tracking-[0.2em] text-[#C6A35A] font-medium text-xs mb-4 block">
              PERGUNTAS FREQUENTES
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-[#2B2B2B] mb-6">
              Tire Suas Dúvidas
            </h2>
            <p className="text-[#6F6B64] font-light">
              Estamos aqui para ajudar você a dar o primeiro passo com confiança.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-[#CFCAC3]">
                <AccordionTrigger className="font-serif text-lg md:text-xl text-left text-[#2B2B2B] hover:text-[#C6A35A] transition-colors py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[#6F6B64] font-sans font-light leading-relaxed pb-6 text-base">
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
