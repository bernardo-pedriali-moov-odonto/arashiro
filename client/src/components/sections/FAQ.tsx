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
    <section id="faq" className="py-28 md:py-36 bg-[#F1EFEA]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <FadeIn>
             <span className="editorial-label mb-4 block">
              PERGUNTAS FREQUENTES
            </span>
             <h2 className="section-title text-[#1D1D1F] mb-6">
              Tire Suas Dúvidas
            </h2>
             <p className="text-[#706E69]">
              Estamos aqui para ajudar você a dar o primeiro passo com confiança.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
               <AccordionItem key={index} value={`item-${index}`} className="border-[#1D1D1F]/15">
                 <AccordionTrigger className="font-medium text-lg md:text-xl text-left text-[#1D1D1F] hover:text-[#B8753F] transition-colors py-7">
                  {faq.question}
                </AccordionTrigger>
                 <AccordionContent className="text-[#706E69] font-sans leading-relaxed pb-7 text-base max-w-2xl">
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
