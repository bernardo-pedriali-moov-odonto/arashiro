import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/5585999378716?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Hadiant%20Clinic%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-50 p-3.5 bg-[#3f3730] text-[#EFDCB5] rounded-full border border-[#B8874A]/60 shadow-[0_12px_30px_rgba(63,55,48,0.28)] hover:bg-[#B8874A] hover:text-[#3f3730] hover:scale-105 transition-all duration-300 group"
      aria-label="Contato via WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-[#3f3730] text-xs font-medium px-3 py-2 rounded-full opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-md">
        Fale conosco
      </span>
    </a>
  );
}
