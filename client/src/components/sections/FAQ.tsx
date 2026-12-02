import { FadeIn } from "@/components/FadeIn";

const faqs = [
  ["Como funciona a avaliação com câmera?", "A câmera intra-oral captura imagens ampliadas dos dentes e da gengiva e as projeta no monitor. O dentista explica o que está observando, conversa sobre prioridades e responde às suas dúvidas."],
  ["Preciso decidir o tratamento na primeira consulta?", "Não. A avaliação serve para entender sua saúde bucal e apresentar possibilidades. Você conversa com a equipe e decide no seu tempo."],
  ["Como são apresentados os custos?", "Após a avaliação, apresentamos um orçamento organizado por etapas, com transparência sobre o planejamento financeiro."],
  ["Quais tratamentos posso encontrar na Arashiro?", "A clínica reúne avaliação com câmera intra-oral, prevenção e limpeza, restaurações, implantes, próteses, ortodontia, tratamento de canal e cirurgias simples e de siso."],
  ["A clínica tem estacionamento?", "Sim. Há estacionamento próprio frontal para pacientes."],
];

export function FAQ() {
  return (
    <section id="faq" className="bg-[#F1ECE4] py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-5 md:px-10">
        <FadeIn>
          <span className="editorial-label">PERGUNTAS FREQUENTES</span>
          <h2 className="section-title mb-10 mt-5 text-[#142738]">
            Comece com <span className="display-serif italic text-[#A68650]">todas as respostas.</span>
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {faqs.map(([question, answer], i) => (
              <article key={question} className={`border border-[#E3DDD3] border-t-2 border-t-[#BFA06A] bg-[#FAF8F5] p-6 md:p-8 ${i === faqs.length - 1 ? "md:col-span-2" : ""}`}>
                <h3 className="font-display text-xl font-semibold leading-snug text-[#1F3A52] md:text-2xl">{question}</h3>
                <p className="mt-4 text-sm leading-7 text-[#6B655E]">{answer}</p>
              </article>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
