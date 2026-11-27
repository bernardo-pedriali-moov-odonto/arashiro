import { HandHeart, Layers3, UsersRound } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { whatsappUrl } from "@/config/siteConfig";

export function Specialist() {
  const items = [
    { icon: UsersRound, n: "01", title: "Cada doutor, sua especialidade", text: "Profissionais dedicados a cada área para que o cuidado seja conduzido por quem entende daquele tratamento." },
    { icon: Layers3, n: "02", title: "Um plano que conversa", text: "As especialidades se integram para organizar as etapas do seu cuidado sem fazer você rodar a cidade." },
    { icon: HandHeart, n: "03", title: "Você no centro das decisões", text: "Escuta, explicação clara e respeito ao seu tempo em cada conversa sobre o tratamento." },
  ];
  return <section id="specialist" className="border-y border-[#E3DDD3] bg-[#F1ECE4] py-20 md:py-28">
    <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
      <FadeIn><span className="editorial-label">ODONTOLOGIA INTEGRADA</span><h2 className="section-title mt-5 max-w-lg text-[#142738]">Cada doutor na sua especialidade. <span className="display-serif italic text-[#A68650]">Todos juntos por você.</span></h2><p className="mt-6 max-w-md text-sm leading-7 text-[#6B655E]">Em vez de um único profissional fazer tudo ou de você procurar clínicas diferentes, a Arashiro reúne especialistas dedicados sob o mesmo teto.</p><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="mt-8 inline-flex border-b border-[#BFA06A] pb-2 text-[10px] font-semibold uppercase tracking-[.16em] text-[#1F3A52]">Conheça a equipe integrada <span className="ml-3">→</span></a></FadeIn>
      <div className="grid gap-0 border-t border-[#1F3A52]/15 sm:grid-cols-3 sm:border-l">{items.map((item,i)=>{const Icon=item.icon;return <FadeIn key={item.n} delay={i*.08}><article className={`min-h-full border-b border-[#1F3A52]/15 p-6 md:p-7 ${i ? "sm:border-l" : ""}`}><p className="font-display text-4xl italic text-[#BFA06A]">{item.n}</p><Icon className="mt-7 text-[#1F3A52]" size={23} strokeWidth={1.4}/><h3 className="mt-5 font-display text-2xl font-semibold leading-tight text-[#142738]">{item.title}</h3><p className="mt-3 text-xs leading-6 text-[#6B655E]">{item.text}</p></article></FadeIn>})}</div>
    </div>
  </section>;
}
