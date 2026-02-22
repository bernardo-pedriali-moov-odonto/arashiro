import { Instagram, Facebook, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#2A2A2A] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-1">
            <a href="#hero" className="inline-block mb-6">
              <span className="font-display font-bold text-3xl tracking-wider text-primary">
                NURÁLI
              </span>
              <span className="block font-sans font-light text-xs tracking-[0.2em] uppercase text-white/50 mt-1">
                Odontologia
              </span>
            </a>
            <p className="text-white/60 font-light text-sm leading-relaxed mb-6">
              Odontologia de excelência, focada em resultados estéticos e na saúde plena do seu sorriso.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-primary hover:text-white hover:border-primary transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-primary hover:text-white hover:border-primary transition-all">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="text-white/60 hover:text-primary transition-colors text-sm">A Clínica</a></li>
              <li><a href="#treatments" className="text-white/60 hover:text-primary transition-colors text-sm">Tratamentos</a></li>
              <li><a href="#specialist" className="text-white/60 hover:text-primary transition-colors text-sm">Especialista</a></li>
              <li><a href="#faq" className="text-white/60 hover:text-primary transition-colors text-sm">Dúvidas Frequentes</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg mb-6">Tratamentos</h4>
            <ul className="space-y-3">
              <li className="text-white/60 text-sm">Lentes de Contato</li>
              <li className="text-white/60 text-sm">Implantes Dentários</li>
              <li className="text-white/60 text-sm">Harmonização Facial</li>
              <li className="text-white/60 text-sm">Invisalign</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg mb-6">Contato</h4>
            <ul className="space-y-4">
              <li className="text-white/60 text-sm flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                <span>Av. Paulista, 1000 - Bela Vista<br/>São Paulo - SP</span>
              </li>
              <li className="text-white/60 text-sm">
                <span className="block text-white/40 uppercase tracking-wider text-xs mb-1">WhatsApp</span>
                +55 44 9999-9999
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} Nuráli Odontologia. Todos os direitos reservados.
          </p>
          <p className="text-white/40 text-xs">
            Responsável Técnico: Dr. Nome - CRO/SP 00000
          </p>
        </div>
      </div>
    </footer>
  );
}
