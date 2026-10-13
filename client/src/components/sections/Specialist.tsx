import { FadeIn } from "@/components/FadeIn";
import helanoPhoto from "@assets/db665036-7865-4a55-bbdf-d28eb2a83e16.JPG_1788613519827.jpeg";
import helloysePhoto from "@assets/956A0203.jpg_1788613519831.jpeg";

export function Specialist() {
  const people = [
    {
      name: "Dr. Helano Martins",
      credential: "Cirurgião-dentista · CRO 4735",
      photo: helanoPhoto,
      position: "object-center",
      description: "Com 20 anos de profissão, é especialista em Ortodontia e Estética Avançada e possui pós-graduação em Harvard. Como Invisalign Doctor, combina lentes de contato dental, tecnologia e planejamento cuidadoso para criar sorrisos naturais e personalizados.",
    },
    {
      name: "Dra. Helloyse Lira",
      credential: "Cirurgiã-dentista · CRO 17893",
      photo: helloysePhoto,
      position: "object-[center_28%]",
      description: "Expert em clareamento dental, conduz cada tratamento com atenção individual para realçar a beleza do sorriso com leveza, cuidado e naturalidade.",
    },
  ];

  return <section id="specialist" data-nav-theme="light" className="border-y border-[#3f3730]/10 bg-[#EFEEEB] py-24 md:py-32"><div className="mx-auto max-w-7xl px-5 md:px-10"><div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]"><FadeIn><span className="editorial-label">PESSOAS POR TRÁS DO CUIDADO</span><h2 className="section-title mt-5 max-w-lg">Experiência que começa antes da cadeira.</h2><p className="mt-6 max-w-md leading-relaxed text-[#3f3730]/70">Na Hadiant, cada plano nasce de escuta, estudo contínuo e uma visão integrada do sorriso. Sem excessos: apenas decisões cuidadosas e resultados que pertencem a você.</p></FadeIn><div className="grid gap-4 sm:grid-cols-2">{people.map(({ name, credential, photo, position, description }, i) => <FadeIn key={name} delay={i * .1}><div className="overflow-hidden border-t-2 border-[#B8874A] bg-[#EFDCB5]/45"><div className="aspect-[4/5] overflow-hidden"><img src={photo} alt={`Retrato de ${name}`} className={`h-full w-full object-cover ${position}`} /></div><div className="p-7 md:p-9"><span className="display-serif text-6xl italic text-[#B8874A]/60">0{i + 1}</span><h3 className="mt-8 text-2xl">{name}</h3><p className="mt-3 text-xs uppercase tracking-[.14em] text-[#9a6e3e]">{credential}</p><p className="mt-6 text-sm leading-relaxed text-[#3f3730]/70">{description}</p></div></div></FadeIn>)}</div></div></div></section>;
}