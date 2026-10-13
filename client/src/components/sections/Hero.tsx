import { FadeIn } from "@/components/FadeIn";
import heroPhoto from "@assets/_JTV6766.jpg_1788613065766.jpeg";
const whatsapp = "https://wa.me/5585999378716?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Hadiant%20Clinic%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.";
export function Hero() {
  return <section id="hero" data-nav-theme="dark" className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#3f3730] pb-12 pt-28 md:pb-20">
    <div className="absolute inset-0 opacity-70"><img src={heroPhoto} alt="Dra. Helloyse Lira e Dr. Helano Martins na Hadiant Clinic" className="h-full w-full object-cover object-[58%_center] md:object-center" /><div className="absolute inset-0 bg-gradient-to-t from-[#3f3730] via-[#3f3730]/45 to-transparent" /></div>
    <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-10">
      <FadeIn><p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#EFDCB5]">Odontologia de precisão · Eusébio, Ceará</p></FadeIn>
      <FadeIn delay={.1}><h1 className="max-w-4xl text-[clamp(3.2rem,8vw,7.6rem)] font-light leading-[.88] tracking-[-.07em] text-[#EFEEEB]">Seu sorriso,<br /><span className="display-serif italic text-[#EFDCB5]">com verdade.</span></h1></FadeIn>
      <FadeIn delay={.2} className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center"><p className="max-w-sm text-sm leading-relaxed text-[#EFEEEB]/75">Uma ampla variedade de procedimentos odontológicos, com uma equipe integrada para acompanhar todas as etapas do seu tratamento na Hadiant — sem precisar procurar outras clínicas.</p><a href={whatsapp} target="_blank" rel="noreferrer" className="rounded-full bg-[#EFDCB5] px-7 py-4 text-[10px] font-semibold uppercase tracking-[.16em] text-[#3f3730] transition hover:bg-[#EFEEEB]">Conversar com a Hadiant</a></FadeIn>
    </div>
  </section>;
}