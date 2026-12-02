import { useState } from "react";
import { ArrowUpRight, Camera } from "lucide-react";
import {
  BracesIcon,
  DentalImplantIcon,
  DentalProsthesisIcon,
  OralSurgeryIcon,
  RootCanalIcon,
  ToothRestoreIcon,
  ToothSparkleIcon,
} from "@/components/DentalIcons";
import { FadeIn } from "@/components/FadeIn";
import { whatsappUrl } from "@/config/siteConfig";

const filters = ["Todos", "Prevenção & Clínica Geral", "Reabilitação & Implantes", "Cirurgia & Canal", "Ortodontia"];
const services = [
  { name:"Avaliação com Câmera Intra-oral", desc:"Diagnóstico visual completo e plano integrado", group:1, icon:Camera },
  { name:"Limpeza e Prevenção", desc:"Profilaxia, remoção de tártaro e manutenção da saúde bucal", group:1, icon:ToothSparkleIcon },
  { name:"Restaurações em Geral", desc:"Recuperação funcional e estética com naturalidade", group:1, icon:ToothRestoreIcon },
  { name:"Implantes Dentários", desc:"Reabilitação fixa segura para voltar a sorrir e mastigar com firmeza", group:2, icon:DentalImplantIcon },
  { name:"Próteses em Geral", desc:"Soluções sob medida para conforto, encaixe e estética", group:2, icon:DentalProsthesisIcon },
  { name:"Aparelho Ortodôntico", desc:"Alinhamento dentário e correção da mordida com acompanhamento especializado", group:4, icon:BracesIcon },
  { name:"Tratamento de Canal (Endodontia)", desc:"Tecnologia e precisão para aliviar a dor e preservar o dente natural", group:3, icon:RootCanalIcon },
  { name:"Cirurgias Simples e de Siso", desc:"Procedimentos seguros, planejados e com pós-operatório acompanhado de perto", group:3, icon:OralSurgeryIcon },
];

export function Treatments() {
  const [filter,setFilter]=useState(0);
  const visible=filter===0?services:services.filter(s=>s.group===filter);
  return <section id="treatments" className="bg-[#FAF8F5] py-24 md:py-32">
    <div className="mx-auto max-w-7xl px-5 md:px-10">
      <FadeIn className="mb-10 max-w-3xl"><span className="editorial-label">ESPECIALIDADES</span><h2 className="section-title mt-5 text-[#142738]">Um lugar só. <span className="display-serif italic text-[#A68650]">Muitas formas de cuidar.</span></h2><p className="mt-5 max-w-2xl text-sm leading-7 text-[#6B655E]">Da prevenção à reabilitação, cada cuidado é conduzido por um especialista dedicado e conectado ao seu plano.</p></FadeIn>
      <div className="mb-8 flex gap-2 overflow-x-auto pb-3" role="tablist" aria-label="Filtrar especialidades">{filters.map((label,i)=><button key={label} role="tab" aria-selected={filter===i} onClick={()=>setFilter(i)} className={`shrink-0 rounded-full border px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[.1em] transition ${filter===i?"border-[#1F3A52] bg-[#1F3A52] text-white":"border-[#E3DDD3] text-[#6B655E] hover:border-[#BFA06A] hover:text-[#1F3A52]"}`}>{label}</button>)}</div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">{visible.map((item,i)=>{const Icon=item.icon;return <FadeIn key={item.name} delay={i*.045}><article className="group relative flex h-full min-h-[255px] flex-col border border-[#E3DDD3] bg-[#FAF8F5] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#BFA06A] hover:bg-white hover:shadow-[0_18px_35px_rgba(20,39,56,.07)] before:absolute before:left-0 before:top-0 before:h-[2px] before:w-0 before:bg-[#BFA06A] before:transition-all hover:before:w-full"><Icon className="text-[#1F3A52]" size={24} strokeWidth={1.35}/><h3 className="mt-7 font-display text-[23px] font-semibold leading-tight text-[#142738]">{item.name}</h3><p className="mt-3 flex-1 text-xs leading-6 text-[#6B655E]">{item.desc}</p><a href={whatsappUrl(`Olá! Vim pelo site da Arashiro Odontologia Integrada e gostaria de saber mais sobre ${item.name} e agendar uma avaliação.`)} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[.12em] text-[#1F3A52]">Agendar Avaliação <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"/></a></article></FadeIn>})}</div>
    </div>
  </section>;
}
