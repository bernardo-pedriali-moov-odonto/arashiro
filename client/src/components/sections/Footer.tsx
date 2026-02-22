import { Instagram, Facebook, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#2B2B2B] text-[#FAF8F4] pt-24 pb-12 relative overflow-hidden">
      {/* Watermark Logo Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
        <span className="font-display text-[20vw] select-none">Nuráli</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          <div className="lg:col-span-1">
            <a href="#hero" className="inline-block mb-8 group">
              <span className="font-display font-medium text-3xl tracking-tight text-[#FAF8F4]">
                Nuráli
              </span>
              <span className="block font-sans font-light text-[10px] tracking-[0.2em] uppercase text-[#C6A35A] mt-1">
                Odontologia
              </span>
            </a>
            <p className="text-[#CFCAC3] font-sans font-light text-sm leading-relaxed mb-8">
              Cuidando do seu sorriso em cada etapa do caminho. Experiência premium em Foz do Iguaçu – PR.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-[#FAF8F4]/10 flex items-center justify-center text-[#C6A35A] hover:bg-[#C6A35A] hover:text-[#FAF8F4] hover:border-[#C6A35A] transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[#FAF8F4]/10 flex items-center justify-center text-[#C6A35A] hover:bg-[#C6A35A] hover:text-[#FAF8F4] hover:border-[#C6A35A] transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg mb-8 text-[#FAF8F4]">Explorar</h4>
            <ul className="space-y-4">
              <li><a href="#hero" className="text-[#CFCAC3] hover:text-[#C6A35A] transition-colors text-sm">Início</a></li>
              <li><a href="#treatments" className="text-[#CFCAC3] hover:text-[#C6A35A] transition-colors text-sm">Tratamentos</a></li>
              <li><a href="#about" className="text-[#CFCAC3] hover:text-[#C6A35A] transition-colors text-sm">Sobre Nós</a></li>
              <li><a href="#testimonials" className="text-[#CFCAC3] hover:text-[#C6A35A] transition-colors text-sm">Depoimentos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg mb-8 text-[#FAF8F4]">Tratamentos</h4>
            <ul className="space-y-4">
              <li className="text-[#CFCAC3] text-sm">Implantes Dentários</li>
              <li className="text-[#CFCAC3] text-sm">Ortodontia Digital</li>
              <li className="text-[#CFCAC3] text-sm">Lentes de Contato</li>
              <li className="text-[#CFCAC3] text-sm">Harmonização Orofacial</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg mb-8 text-[#FAF8F4]">Unidade Foz do Iguaçu</h4>
            <ul className="space-y-6">
              <li className="flex gap-3 text-[#CFCAC3] text-sm leading-relaxed">
                <MapPin size={18} className="text-[#C6A35A] shrink-0" />
                <span>Avenida jose maria de brito 1474<br/>Foz do Iguaçu – PR – 85864320</span>
              </li>
              <li className="flex gap-3 text-[#CFCAC3] text-sm">
                <Phone size={18} className="text-[#C6A35A] shrink-0" />
                <span>(45) 99149-1003</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-[#FAF8F4]/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-[#CFCAC3] text-xs">
          <p>© {new Date().getFullYear()} Nuráli Odontologia – Foz do Iguaçu/PR. Todos os direitos reservados.</p>
          <p>Responsável Técnico: Dr. Nome Sobrenome - CRO/PR 00000</p>
        </div>
      </div>
    </footer>
  );
}
