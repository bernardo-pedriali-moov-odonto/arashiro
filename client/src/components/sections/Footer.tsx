import { Instagram, Facebook, MapPin, Phone } from "lucide-react";
import logoWhite from "@assets/LOGO_VF_BRANCO_1788116476384.png";

export function Footer() {
  return (
    <footer data-nav-theme="dark" className="relative overflow-hidden bg-[#AEA3A0] pb-12 pt-24 text-white">
      {/* Watermark Logo Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
         <span className="display-serif italic text-[20vw] select-none">Viana</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          <div className="lg:col-span-1">
            <a href="#hero" className="inline-block mb-8 group" aria-label="Studio Viana Frascino, início">
              <img
                src={logoWhite}
                alt="Studio Viana Frascino — Odontologia Digital"
                className="h-12 w-auto object-contain"
              />
            </a>
             <p className="text-white/55 font-sans text-sm leading-relaxed mb-8">
               Uma experiência de bem-estar conduzida por tecnologia, precisão e atenção genuína.
            </p>
            <div className="flex gap-4">
               <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#C8BFBC] hover:bg-[#837773] hover:text-white hover:border-[#837773] transition-all">
                <Instagram size={18} />
              </a>
               <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#C8BFBC] hover:bg-[#837773] hover:text-white hover:border-[#837773] transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
             <h4 className="font-medium text-base mb-8 text-white">Explorar</h4>
            <ul className="space-y-4">
               <li><a href="#hero" className="text-white/50 hover:text-[#C8BFBC] transition-colors text-sm">Início</a></li>
               <li><a href="#treatments" className="text-white/50 hover:text-[#C8BFBC] transition-colors text-sm">Tratamentos</a></li>
               <li><a href="#about" className="text-white/50 hover:text-[#C8BFBC] transition-colors text-sm">Sobre nós</a></li>
               <li><a href="#testimonials" className="text-white/50 hover:text-[#C8BFBC] transition-colors text-sm">Depoimentos</a></li>
            </ul>
          </div>

          <div>
             <h4 className="font-medium text-base mb-8 text-white">Tratamentos</h4>
            <ul className="space-y-4">
               <li className="text-white/50 text-sm">Implantes Dentários</li>
               <li className="text-white/50 text-sm">Ortodontia Digital</li>
               <li className="text-white/50 text-sm">Lentes de Contato</li>
               <li className="text-white/50 text-sm">Harmonização Orofacial</li>
            </ul>
          </div>

          <div>
             <h4 className="font-medium text-base mb-8 text-white">Studio Viana Frascino</h4>
            <ul className="space-y-6">
               <li className="flex gap-3 text-white/50 text-sm leading-relaxed">
                 <MapPin size={18} className="text-[#C8BFBC] shrink-0" />
                 <span>Atendimento com hora marcada<br/>Consulte nossa equipe</span>
              </li>
               <li className="flex gap-3 text-white/50 text-sm">
                 <Phone size={18} className="text-[#C8BFBC] shrink-0" />
                 <span>Agendamentos pelo WhatsApp</span>
              </li>
            </ul>
          </div>

        </div>

         <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-white/40 text-xs">
          <p>© {new Date().getFullYear()} Studio Viana Frascino – Odontologia Digital. Todos os direitos reservados.</p>
          <p>Responsável Técnico: Dr. Nome Sobrenome - CRO/PR 00000</p>
        </div>
      </div>
    </footer>
  );
}
