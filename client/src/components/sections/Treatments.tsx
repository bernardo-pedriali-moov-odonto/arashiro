import { FadeIn } from "@/components/FadeIn";
import { Sparkles, Activity, Shield, Scissors, ScanLine, Smile } from "lucide-react";

const treatments = [
  {
    title: "Dentística Estética",
    description: "Planejamos estética e função para um sorriso natural, saudável e alinhado à sua identidade.",
    items: ["Clareamento dental", "Restaurações estéticas", "Facetas diretas e indiretas", "Lentes de contato dental", "Reconstruções minimamente invasivas"],
    icon: <Smile className="w-5 h-5 text-[#AEA3A0]" />,
  },
  {
    title: "Reabilitação Oral",
    description: "Recupere conforto, segurança e qualidade de vida com um planejamento completo.",
    items: ["Coroas unitárias", "Próteses sobre implantes", "Próteses fixas e removíveis", "Reabilitações parciais e totais", "Planejamento funcional e estético"],
    icon: <Activity className="w-5 h-5 text-[#AEA3A0]" />,
  },
  {
    title: "Implantodontia",
    description: "Precisão digital e técnica para devolver estabilidade e naturalidade ao sorriso.",
    items: ["Implantes dentários", "Cirurgia guiada", "Enxertos ósseos e gengivais", "Reabilitação sobre implantes", "Planejamento digital do caso"],
    icon: <ScanLine className="w-5 h-5 text-[#AEA3A0]" />,
    featured: true,
  },
  {
    title: "Endodontia",
    description: "Cuidado preciso para preservar a saúde e a estrutura dos seus dentes.",
    items: ["Tratamento de canal", "Retratamento endodôntico"],
    icon: <Shield className="w-5 h-5 text-[#AEA3A0]" />,
  },
  {
    title: "Periodontia",
    description: "Prevenção e tratamento para manter gengivas saudáveis e um sorriso duradouro.",
    items: ["Gengivite e periodontite", "Cirurgias periodontais", "Enxertos gengivais", "Aumento de coroa clínica", "Manutenção periodontal"],
    icon: <Sparkles className="w-5 h-5 text-[#AEA3A0]" />,
  },
  {
    title: "Ortodontia",
    description: "Movimente seu sorriso com discrição, planejamento e acompanhamento próximo.",
    items: ["Alinhadores invisíveis (Invisalign)", "Ortodontia para crianças, adolescentes e adultos"],
    icon: <Scissors className="w-5 h-5 text-[#AEA3A0]" />,
  },
];

export function Treatments() {
  return (
    <section id="treatments" data-nav-theme="light" className="py-28 md:py-36 bg-[#F1EFEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
             <span className="editorial-label mb-4 block">
              NOSSOS TRATAMENTOS
            </span>
             <h2 className="section-title text-[#1D1D1F] mb-6">
               Especialidades para uma jornada completa.
            </h2>
             <p className="text-[#706E69] font-sans text-lg">
              Tecnologia e cuidado humanizado em cada procedimento.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 items-stretch">
            {treatments.map((t, i) => (
            <FadeIn key={t.title} delay={i * 0.1} direction="up" className="h-full">
              <div className={`group bg-[#FAFAF8] p-8 md:p-9 h-full border border-[#1D1D1F]/10 hover:border-[#AEA3A0] shadow-[0_6px_24px_rgba(29,29,31,0.05)] hover:shadow-[0_16px_40px_rgba(29,29,31,0.1)] transition-all duration-500 rounded-[22px] flex flex-col ${t.featured ? 'lg:-translate-y-4 bg-[#1D1D1F] border-[#1D1D1F]' : ''}`}>
                <div className={`mb-8 w-11 h-11 rounded-full flex items-center justify-center ${t.featured ? 'bg-[#AEA3A0]/25' : 'bg-[#F1EFEA]'}`}>{t.icon}</div>
                <h3 className={`text-2xl font-medium mb-4 ${t.featured ? 'text-white' : 'text-[#1D1D1F]'}`}>{t.title}</h3>
                <p className={`text-sm leading-relaxed mb-6 ${t.featured ? 'text-white/65' : 'text-[#706E69]'}`}>{t.description}</p>
                <ul className={`space-y-2 text-xs leading-relaxed flex-grow ${t.featured ? 'text-white/55' : 'text-[#706E69]'}`}>
                  {t.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className={t.featured ? "text-[#D7C4BE]" : "text-[#AEA3A0]"}>+</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <span className={`mt-8 text-xl transition-transform group-hover:translate-x-1 ${t.featured ? 'text-[#D7C4BE]' : 'text-[#AEA3A0]'}`}>↗</span>
              </div>
            </FadeIn>
          ))}

          {/* Special CTA Card */}
          <FadeIn delay={0.6} direction="up" className="h-full">
             <div className="bg-[#AEA3A0] p-10 h-full rounded-[22px] flex flex-col items-center justify-center text-center">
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
