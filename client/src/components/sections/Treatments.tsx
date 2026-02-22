import { FadeIn } from "@/components/FadeIn";
import { motion } from "framer-motion";

const treatments = [
  {
    title: "Ortodontia",
    description: "Utilizamos diversas técnicas ortodônticas para garantir o melhor alinhamento dos seus dentes e um sorriso saudável. Oferecemos desde os tradicionais aparelhos metálicos até tecnologias mais avançadas como os alinhadores invisíveis. Cada tratamento é personalizado, levando em consideração as suas necessidades e o seu conforto.",
  },
  {
    title: "Tratamento de Canal",
    description: "O tratamento de canal é realizado com técnicas modernas e seguras, garantindo conforto e eficiência. Esse procedimento é essencial para salvar dentes gravemente comprometidos, removendo a polpa infectada ou danificada e restaurando a saúde do dente. Utilizamos tecnologia avançada para proporcionar uma recuperação rápida e o alívio da dor.",
  },
  {
    title: "Exodontia",
    description: "A exodontia, ou extração dentária, é um procedimento realizado com segurança e precisão. Indicada em casos de dentes severamente comprometidos ou impossíveis de recuperar, garantimos que a remoção seja feita de forma minimamente invasiva e com o máximo de conforto. Com técnicas avançadas e anestesias modernas, priorizamos uma recuperação rápida e tranquila.",
  },
  {
    title: "Facetas e Lentes Dentárias",
    description: "Transformamos sorrisos com a aplicação de lentes de contato dentais e facetas de porcelana. Essas técnicas estéticas são ideais para corrigir imperfeições como manchas, desalinhamentos leves e desgastes nos dentes, proporcionando um sorriso harmônico e natural.",
  },
  {
    title: "Clareamento",
    description: "Recupere o brilho do seu sorriso com o clareamento dental. Utilizamos técnicas modernas e seguras para remover manchas e descolorações, deixando seus dentes mais brancos de forma natural. Seja com o clareamento a laser ou caseiro supervisionado, garantimos resultados visíveis e duradouros, sempre priorizando a saúde dos seus dentes e gengivas.",
  },
  {
    title: "Próteses",
    description: "Recupere a funcionalidade e a estética do seu sorriso com as próteses dentárias. Utilizamos materiais de alta qualidade e técnicas avançadas para restaurar dentes perdidos, devolvendo a você confiança e conforto ao sorrir, mastigar e falar. Oferecemos opções de próteses fixas e removíveis, sempre com um planejamento personalizado.",
  },
];

const ToothIcon = () => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className="w-8 h-8 text-white"
  >
    <path d="M7 3C4.23858 3 2 5.23858 2 8C2 10.1587 3.36444 12.0001 5.26923 12.6923C5.73077 15.4615 7.11538 18.2308 9.88462 19.6154C10.8077 20.0769 11.2692 21 12 21C12.7308 21 13.1923 20.0769 14.1154 19.6154C16.8846 18.2308 18.2692 15.4615 18.7308 12.6923C20.6356 12.0001 22 10.1587 22 8C22 5.23858 19.7614 3 17 3C14.2386 3 12 4.38462 12 7C12 4.38462 9.76142 3 7 3Z" />
  </svg>
);

export function Treatments() {
  return (
    <section id="treatments" className="relative pt-32 pb-24 md:pb-32 bg-[#0A1628] overflow-visible">
      {/* Concave Wave Separator */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180 bg-[#FAF8F4]">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[60px] md:h-[100px] text-[#0A1628] fill-current"
        >
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"></path>
        </svg>
      </div>

      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
          <FadeIn>
            <span className="text-white/60 font-light text-sm mb-2 block tracking-wide">
              Confira nossos
            </span>
            <h2 className="font-display text-5xl md:text-6xl text-white font-normal">
              Serviços
            </h2>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-8">
          {treatments.map((t, i) => (
            <FadeIn key={t.title} delay={i * 0.1} direction="up" className="h-full">
              <div className="group relative bg-[#112040] border border-[#1E3A5F] rounded-[16px] p-8 md:p-10 h-full flex flex-col transition-all duration-300 hover:bg-[#162950] hover:border-[#2A4D7D]">
                {/* Floating Icon Wrapper */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                  <motion.div 
                    whileHover={{ rotate: 8 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative w-20 h-20 flex items-center justify-center"
                  >
                    {/* Double Border Circle */}
                    <div className="absolute inset-0 rounded-full border border-dashed border-[#1E3A5F] scale-110"></div>
                    <div className="absolute inset-0 rounded-full border-2 border-[#1E3A5F] bg-[#112040]"></div>
                    <div className="relative z-10 flex items-center justify-center">
                      <ToothIcon />
                    </div>
                  </motion.div>
                </div>

                <div className="mt-8 text-center md:text-left">
                  <h3 className="font-sans font-bold text-white text-xl md:text-2xl mb-4">
                    {t.title}
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed font-sans">
                    {t.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
