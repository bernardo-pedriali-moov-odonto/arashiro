import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { clinicPhotos } from "@/config/siteConfig";

export function Experience() {
  const [selected, setSelected] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const close = () => setSelected(null);
  const move = (delta: number) => setSelected((current) => current === null ? null : (current + delta + clinicPhotos.length) % clinicPhotos.length);
  useEffect(() => {
    if (selected === null) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLButtonElement>("button")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "Tab" && dialog) {
        const buttons = Array.from(dialog.querySelectorAll<HTMLButtonElement>("button"));
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault(); last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; previousFocus?.focus(); };
  }, [selected !== null]);
  return <section id="about" className="bg-[#FAF8F5] py-24 md:py-32">
    <div className="mx-auto max-w-7xl px-5 md:px-10">
      <div className="mb-12 grid items-end gap-8 md:grid-cols-[1fr_.65fr] md:mb-16">
        <FadeIn><span className="editorial-label">A CLÍNICA · +20 ANOS</span><h2 className="section-title mt-5 max-w-2xl text-[#142738]">Um lugar para cuidar <span className="display-serif italic text-[#A68650]">com clareza e calma.</span></h2></FadeIn>
        <FadeIn delay={.1}><p className="max-w-md text-sm leading-7 text-[#6B655E]">Há mais de duas décadas, a Arashiro reúne atendimento humanizado e estrutura moderna. Da chegada à avaliação, cada etapa é feita para você entender, perguntar e decidir com tranquilidade.</p></FadeIn>
      </div>
      <div className="grid grid-cols-2 gap-3 md:auto-rows-[230px] md:grid-cols-12 md:grid-rows-[250px_230px]">
        {clinicPhotos.map((photo,i)=><FadeIn key={photo.src} delay={i*.06} className={`${i===0?"col-span-2 md:col-span-7 md:row-span-2":i===1?"md:col-span-5":i===2?"md:col-span-5":i===3?"md:col-span-5":"col-span-2 md:col-span-7"}`}><button onClick={()=>setSelected(i)} aria-label={`Ampliar foto: ${photo.caption}`} className={`group relative block w-full overflow-hidden bg-[#F1ECE4] text-left ${i===0?"aspect-[1.25] h-full min-h-[360px] md:aspect-auto":i===4?"aspect-[2.2] md:aspect-auto md:h-full":"aspect-[1.55] md:aspect-auto md:h-full"}`}><img src={photo.src} alt={photo.caption} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"/><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#142738]/75 to-transparent px-5 pb-4 pt-12 text-left text-[10px] font-medium uppercase tracking-[.15em] text-white">{photo.caption}</span><span className="absolute right-4 top-4 rounded-full border border-white/60 bg-[#142738]/35 px-3 py-1.5 text-[8px] uppercase tracking-[.16em] text-white opacity-0 transition group-hover:opacity-100">Ampliar</span></button></FadeIn>)}
      </div>
    </div>
    {selected!==null&&<div ref={dialogRef} role="dialog" aria-modal="true" aria-label="Galeria da clínica" onClick={close} className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101E2A]/95 p-4 md:p-10"><button onClick={close} aria-label="Fechar galeria" className="absolute right-5 top-5 z-10 rounded-full border border-white/25 p-3 text-white"><X size={20}/></button><button onClick={(e)=>{e.stopPropagation();move(-1)}} aria-label="Foto anterior" className="absolute left-3 z-10 rounded-full border border-white/25 bg-white/10 p-3 text-white md:left-8"><ArrowLeft size={20}/></button><figure onClick={(e)=>e.stopPropagation()} className="max-h-full max-w-5xl"><img src={clinicPhotos[selected].src} alt={clinicPhotos[selected].caption} className="max-h-[78vh] max-w-full object-contain"/><figcaption className="mt-4 text-center font-display text-2xl italic text-white">{clinicPhotos[selected].caption} <span className="ml-3 font-sans text-xs not-italic text-white/55">{selected+1} / {clinicPhotos.length}</span></figcaption></figure><button onClick={(e)=>{e.stopPropagation();move(1)}} aria-label="Próxima foto" className="absolute right-3 z-10 rounded-full border border-white/25 bg-white/10 p-3 text-white md:right-8"><ArrowRight size={20}/></button></div>}
  </section>;
}
