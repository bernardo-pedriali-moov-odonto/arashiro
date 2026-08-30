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
    <section id="treatments" className="py-28 md:py-36 bg-[#F1EFEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
             <span className="editorial-label mb-4 block">
              NOSSOS TRATAMENTOS
            </span>
             <h2 className="section-title text-[#1D1D1F] mb-6">
              Soluções Completas para o Seu Sorriso
            </h2>
             <p className="text-[#706E69] font-sans text-lg">
              Tecnologia e cuidado humanizado em cada procedimento.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 items-stretch">
          {treatments.map((t, i) => (
            <FadeIn key={t.title} delay={i * 0.1} direction="up" className="h-full">
              <div className={`group bg-[#FAFAF8] p-8 md:p-9 h-full border border-[#1D1D1F]/10 hover:border-[#B8753F]/50 shadow-[0_6px_24px_rgba(29,29,31,0.05)] hover:shadow-[0_16px_40px_rgba(29,29,31,0.1)] transition-all duration-500 rounded-[22px] flex flex-col ${t.featured ? 'lg:-translate-y-4 bg-[#1D1D1F] border-[#1D1D1F]' : ''}`}>
                <div className={`mb-8 w-11 h-11 rounded-full flex items-center justify-center ${t.featured ? 'bg-[#B8753F]/20' : 'bg-[#F1EFEA]'}`}>{t.icon}</div>
                <h3 className={`text-2xl font-medium mb-4 ${t.featured ? 'text-white' : 'text-[#1D1D1F]'}`}>{t.title}</h3>
                <p className={`text-sm leading-relaxed flex-grow ${t.featured ? 'text-white/65' : 'text-[#706E69]'}`}>{t.description}</p>
                <span className={`mt-8 text-xl transition-transform group-hover:translate-x-1 ${t.featured ? 'text-[#E8C79F]' : 'text-[#B8753F]'}`}>↗</span>
              </div>
            </FadeIn>
          ))}

          {/* Special CTA Card */}
          <FadeIn delay={0.6} direction="up" className="h-full">
             <div className="bg-[#B8753F] p-10 h-full rounded-[22px] flex flex-col items-center justify-center text-center">
               <h3 className="text-2xl font-medium text-white mb-4">Não sabe por onde começar?</h3>
               <p className="text-white/75 text-sm mb-8">Agende uma avaliação gratuita com nossa equipe.</p>
              <a 
                href="https://wa.me/5545991491003?text=Ol%C3%A1%2C%20vim%20pelo%20o%20site%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o." 
                target="_blank" 
                rel="noopener noreferrer"
                 className="bg-white hover:bg-[#1D1D1F] text-[#1D1D1F] hover:text-white px-7 py-3.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors"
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
