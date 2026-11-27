import { FormEvent, useState } from "react";
import { ArrowUpRight, CheckCircle2, CircleAlert } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { insertLeadSchema, leadPeriods, leadServices, type InsertLead } from "@shared/schema";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";

type FormValues = InsertLead;
type ApiError = { message?: string; field?: string };

function maskPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length < 3) return digits.length ? `(${digits}` : "";
  if (digits.length <= 6) return `(${digits.slice(0,2)}) ${digits.slice(2)}`;
  return digits.length <= 10
    ? `(${digits.slice(0,2)}) ${digits.slice(2,6)}-${digits.slice(6)}`
    : `(${digits.slice(0,2)}) ${digits.slice(2,7)}-${digits.slice(7)}`;
}

export function Contact() {
  const [values,setValues]=useState<FormValues>({name:"",phone:"",service:"" as FormValues["service"],period:"" as FormValues["period"]});
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  const [fieldError,setFieldError]=useState("");
  const [sent,setSent]=useState(false);
  const update=(key:keyof FormValues,value:string)=>setValues(current=>({...current,[key]:value}));
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setFieldError("");
    const parsed=insertLeadSchema.safeParse(values);
    if(!parsed.success){setFieldError(parsed.error.issues[0].message);return;}
    const cleaned=parsed.data;
    setLoading(true);
    try {
      const response=await fetch("/api/leads",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"include",body:JSON.stringify(cleaned)});
      const body=(await response.json().catch(()=>({})) as ApiError);
      if(!response.ok) {
        if(body.field) setFieldError(body.message||"Confira este campo.");
        else setError(body.message||"Não foi possível enviar agora. Tente novamente ou fale pelo WhatsApp.");
        return;
      }
      setSent(true);
    } catch {
      setError("Não foi possível enviar agora. Tente novamente ou fale pelo WhatsApp.");
    } finally { setLoading(false); }
  }
  const filledMessage=`Olá! Vim pelo site da Arashiro Odontologia Integrada. Meu nome é ${values.name}, meu WhatsApp é ${values.phone}, tenho interesse em ${values.service}. Melhor período para retorno: ${values.period}.`;
  return <section id="contact" className="relative border-t border-[#E3DDD3] bg-[#F1ECE4] py-24 md:py-32">
    <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
      <FadeIn><span className="editorial-label">CONTATO</span><h2 className="section-title mt-5 max-w-lg text-[#142738]">Agende sua avaliação <span className="display-serif italic text-[#A68650]">com tranquilidade.</span></h2><p className="mt-6 max-w-md text-sm leading-7 text-[#6B655E]">Conte como podemos ajudar. Nossa equipe recebe sua solicitação e retorna no melhor período para você.</p><div className="mt-10 border-l-2 border-[#BFA06A] pl-5"><p className="font-display text-2xl italic text-[#1F3A52]">“Você entende primeiro. Decide com clareza.”</p><p className="mt-2 text-[9px] uppercase tracking-[.15em] text-[#6B655E]">{siteConfig.brandName}</p></div></FadeIn>
      <FadeIn delay={.12} direction="left"><div className="border border-[#E3DDD3] bg-[#FAF8F5] p-6 shadow-[0_20px_60px_rgba(20,39,56,.07)] md:p-10">
        {sent?<div className="py-10 text-center" role="status"><CheckCircle2 size={42} className="mx-auto text-[#A68650]" strokeWidth={1.4}/><h3 className="mt-5 font-display text-3xl text-[#142738]">Recebemos seu pedido.</h3><p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#6B655E]">Obrigado por escolher a Arashiro. Nossa equipe vai entrar em contato no período indicado.</p><a href={whatsappUrl(filledMessage)} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1F3A52] px-6 py-3 text-[10px] font-semibold uppercase tracking-wider text-white">Continuar pelo WhatsApp <ArrowUpRight size={14}/></a></div>:<><div className="mb-7"><h3 className="font-display text-3xl text-[#142738]">Vamos conversar?</h3><p className="mt-1 text-xs text-[#6B655E]">Preencha seus dados para a equipe retornar.</p></div>
        <form onSubmit={submit} className="space-y-5">
          <label className="block"><span className="mb-2 block text-[9px] font-semibold uppercase tracking-[.14em] text-[#1F3A52]">Nome completo</span><input required minLength={3} maxLength={120} autoComplete="name" value={values.name} onChange={e=>update("name",e.target.value)} placeholder="Seu nome e sobrenome" className="h-12 w-full border-b border-[#E3DDD3] bg-transparent text-sm text-[#1E242B] outline-none transition placeholder:text-[#6B655E]/50 focus:border-[#BFA06A]"/></label>
          <div className="grid gap-5 sm:grid-cols-2"><label className="block"><span className="mb-2 block text-[9px] font-semibold uppercase tracking-[.14em] text-[#1F3A52]">WhatsApp</span><input required inputMode="tel" autoComplete="tel" value={values.phone} onChange={e=>update("phone",maskPhone(e.target.value))} placeholder="(11) 99999-9999" className="h-12 w-full border-b border-[#E3DDD3] bg-transparent text-sm text-[#1E242B] outline-none transition placeholder:text-[#6B655E]/50 focus:border-[#BFA06A]"/></label>
          <label className="block"><span className="mb-2 block text-[9px] font-semibold uppercase tracking-[.14em] text-[#1F3A52]">Tratamento de interesse</span><select required value={values.service} onChange={e=>update("service",e.target.value)} className="h-12 w-full border-b border-[#E3DDD3] bg-transparent text-sm text-[#1E242B] outline-none focus:border-[#BFA06A]"><option value="">Selecione uma opção</option>{leadServices.map(service=><option key={service} value={service}>{service}</option>)}</select></label></div>
          <label className="block"><span className="mb-2 block text-[9px] font-semibold uppercase tracking-[.14em] text-[#1F3A52]">Melhor período para retorno</span><select required value={values.period} onChange={e=>update("period",e.target.value)} className="h-12 w-full border-b border-[#E3DDD3] bg-transparent text-sm text-[#1E242B] outline-none focus:border-[#BFA06A]"><option value="">Selecione um período</option>{leadPeriods.map(period=><option key={period} value={period}>{period}</option>)}</select></label>
          {fieldError&&<p className="text-xs text-red-700" role="alert">{fieldError}</p>}{error&&<p className="flex gap-2 text-xs leading-5 text-red-700" role="alert"><CircleAlert size={15} className="shrink-0"/>{error}</p>}
          <button type="submit" disabled={loading} className="flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#1F3A52] px-6 text-[10px] font-semibold uppercase tracking-[.14em] text-white transition hover:bg-[#142738] disabled:cursor-wait disabled:opacity-65">{loading?"Enviando solicitação...":"Enviar solicitação"}<ArrowUpRight size={15}/></button>
          <p className="text-center text-[10px] leading-5 text-[#6B655E]">Prefere falar agora? <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="font-semibold text-[#1F3A52] underline decoration-[#BFA06A] underline-offset-4">Chame nossa equipe no WhatsApp.</a></p>
        </form></>}
      </div></FadeIn>
    </div>
  </section>;
}
