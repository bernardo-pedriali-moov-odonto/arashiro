import { FadeIn } from "@/components/FadeIn";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Como funciona a primeira consulta?",
    answer: "Começamos com uma conversa cuidadosa sobre suas expectativas e necessidades. Em seguida, usamos recursos digitais para construir um diagnóstico claro e um plano personalizado.",
  },
  {
    question: "Quais especialidades o Instituto Blanche oferece?",
    answer: "Atuamos em Cirurgia Estética Orofacial, cirurgias plásticas otorrinolaringológicas, Próteses Dentárias, Implantes Dentários e Odontopediatria, com planejamento integrado sempre que necessário.",
  },
  {
    question: "O atendimento é personalizado?",
    answer: "Sim. Cada caso é conduzido de acordo com seu momento, seus objetivos e sua rotina, com acompanhamento próximo e comunicação transparente.",
  },
  {
    question: "A odontologia digital substitui o cuidado humano?",
    answer: "Não. A tecnologia amplia a precisão do diagnóstico e do planejamento, enquanto o cuidado humano orienta cada decisão e torna a jornada mais confortável.",
  },
  {
    question: "Como posso agendar uma avaliação?",
    answer: "Você pode falar conosco pelo WhatsApp ou preencher o formulário de contato. Nossa equipe retornará para encontrar o melhor horário para você.",
  },
];

export function FAQ() {
  return (
    <section id="faq" data-nav-theme="light" className="py-28 md:py-36 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <FadeIn>
             <span className="editorial-label mb-4 block">
              PERGUNTAS FREQUENTES
            </span>
             <h2 className="section-title text-[#07285A] mb-6">
              Tire Suas Dúvidas
            </h2>
             <p className="text-[#07285A]/75">
              Estamos aqui para ajudar você a dar o primeiro passo com confiança.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.2}>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
               <AccordionItem key={index} value={`item-${index}`} className="border-[#07285A]/15">
                 <AccordionTrigger className="font-medium text-lg md:text-xl text-left text-[#07285A] hover:text-[#F9D27A] transition-colors py-7"> 
                  {faq.question}
                </AccordionTrigger>
                 <AccordionContent className="text-[#07285A]/75 font-sans leading-relaxed pb-7 text-base max-w-2xl">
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
