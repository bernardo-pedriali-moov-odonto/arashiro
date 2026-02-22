import { FadeIn } from "@/components/FadeIn";
import { Sparkles, Activity, Shield, Trash2, Scissors, HeartPulse } from "lucide-react";

const treatments = [
  {
    title: "Implantes Dentários",
    description: "Recupere dentes perdidos com segurança, estabilidade e naturalidade.",
    icon: <Activity className="w-8 h-8 text-[#B57A3F]" />,
  },
  {
    title: "HOF",
    description: "Harmonização Orofacial para realçar sua beleza natural com procedimentos modernos.",
    icon: <HeartPulse className="w-8 h-8 text-[#C6A35A]" />,
    featured: true,
  },
  {
    title: "Ortodontia",
    description: "Alinhe seu sorriso com aparelhos modernos e eficientes.",
    icon: <Sparkles className="w-8 h-8 text-[#B57A3F]" />,
  },
  {
    title: "Clareamento Dental",
    description: "Dentes mais brancos e radiantes em poucas sessões.",
    icon: <Sparkles className="w-8 h-8 text-[#B57A3F]" />,
  },
  {
    title: "Tratamento de Canal",
    description: "Tecnologia avançada para tratar e salvar seus dentes com o máximo de conforto.",
    icon: <Scissors className="w-8 h-8 text-[#B57A3F]" />,
  },
  {
    title: "Clínico Geral",
    description: "Prevenção, restaurações e cuidados essenciais para manter sua saúde bucal em dia.",
    icon: <Shield className="w-8 h-8 text-[#B57A3F]" />,
  },
  {
    title: "Extrações",
    description: "Procedimentos seguros e cuidadosos, priorizando seu conforto.",
    icon: <Trash2 className="w-8 h-8 text-[#B57A3F]" />,
  },
];

export function Treatments() {
  return (
    <section id="treatments" className="py-24 md:py-32 bg-[#F2EDE4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
            <span className="uppercase tracking-[0.2em] text-[#C6A35A] font-medium text-xs mb-4 block">
              NOSSOS TRATAMENTOS
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-[#2B2B2B] mb-6">
              Soluções Completas para o Seu Sorriso
            </h2>
            <p className="text-[#6F6B64] font-sans font-light text-lg">
              Tecnologia e cuidado humanizado em cada procedimento.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {treatments.map((t, i) => (
            <FadeIn key={t.title} delay={i * 0.1} direction="up" className="h-full">
              <div className={`group bg-[#FAF8F4] p-10 h-full border-radius-[16px] border border-transparent hover:border-b-[#C6A35A] hover:border-b-2 shadow-[0_4px_24px_rgba(43,43,43,0.07)] hover:shadow-[0_8px_40px_rgba(198,163,90,0.15)] transition-all duration-500 rounded-[16px] flex flex-col ${t.featured ? 'lg:-translate-y-4 border-t-4 border-t-[#C6A35A]' : ''}`}>
                <div className="mb-6">{t.icon}</div>
                <h3 className="font-display text-2xl text-[#2B2B2B] mb-4">{t.title}</h3>
                <p className="text-[#6F6B64] text-sm leading-relaxed flex-grow">{t.description}</p>
              </div>
            </FadeIn>
          ))}

          {/* Special CTA Card */}
          <FadeIn delay={0.6} direction="up" className="h-full">
            <div className="bg-[#2B2B2B] p-10 h-full rounded-[16px] flex flex-col items-center justify-center text-center">
              <h3 className="font-display text-2xl text-[#FAF8F4] mb-4">Não sabe por onde começar?</h3>
              <p className="text-[#FAF8F4]/80 text-sm mb-8">Agende uma avaliação gratuita com nossa equipe.</p>
              <a 
                href="https://wa.me/5545991491003?text=Ol%C3%A1%2C%20vim%20pelo%20o%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o." 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-[#C6A35A] hover:bg-[#A8843F] text-[#FAF8F4] px-8 py-3 rounded-full text-xs font-semibold uppercase tracking-widest transition-colors"
              >
                Falar com a Equipe →
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
