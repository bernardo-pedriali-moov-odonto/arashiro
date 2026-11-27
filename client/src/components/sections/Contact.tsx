import { ArrowUpRight } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { FadeIn } from "@/components/FadeIn";
import { siteConfig, whatsappUrl } from "@/config/siteConfig";

export function Contact() {
  return (
    <section id="contact" className="relative border-t border-[#E3DDD3] bg-[#F1ECE4] py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
        <FadeIn>
          <span className="editorial-label">CONTATO</span>
          <h2 className="section-title mt-5 max-w-lg text-[#142738]">
            Agende sua avaliação <span className="display-serif italic text-[#A68650]">com tranquilidade.</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-[#6B655E]">
            Conte como podemos ajudar diretamente pelo WhatsApp. Nossa equipe está pronta para tirar suas dúvidas e ajudar no agendamento.
          </p>
          <div className="mt-10 border-l-2 border-[#BFA06A] pl-5">
            <p className="font-display text-2xl italic text-[#1F3A52]">“Você entende primeiro. Decide com clareza.”</p>
            <p className="mt-2 text-[9px] uppercase tracking-[.15em] text-[#6B655E]">{siteConfig.brandName}</p>
          </div>
        </FadeIn>
        <FadeIn delay={.12} direction="left">
          <div className="border border-[#E3DDD3] bg-[#FAF8F5] p-6 shadow-[0_20px_60px_rgba(20,39,56,.07)] md:p-10">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1F3A52] text-[#F7E8C6]">
              <SiWhatsapp size={27} aria-hidden="true" />
            </span>
            <h3 className="mt-6 font-display text-3xl text-[#142738]">Vamos conversar pelo WhatsApp?</h3>
            <p className="mt-4 max-w-md text-sm leading-7 text-[#6B655E]">
              Fale com a recepção da Arashiro para conhecer os tratamentos e agendar sua avaliação. Sem cadastro ou formulário.
            </p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#1F3A52] px-6 py-4 text-center text-[10px] font-semibold uppercase tracking-[.14em] text-white transition hover:bg-[#142738]"
            >
              <SiWhatsapp size={19} className="shrink-0" aria-hidden="true" />
              Agendar pelo WhatsApp
              <ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
            </a>
            <p className="mt-4 text-center text-xs text-[#6B655E]">{siteConfig.whatsappDisplay}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
