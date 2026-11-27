export const siteConfig = {
  brandName: "Arashiro Odontologia Integrada",
  yearsOfExperience: "Mais de 20 anos",
  whatsappNumber: "5511997390970",
  whatsappDisplay: "(11) 99739-0970",
  secondaryPhones: ["(11) 2707-5777", "(11) 94307-0808"],
  instagramUrl: "https://www.instagram.com/arashiroodonto/",
  instagramHandle: "@arashiroodonto",
  address: {
    // Confirm the full street and neighborhood with the clinic before publishing more detail.
    street: "Nº 384",
    cityState: "São Paulo - SP",
    mapsUrl: "https://maps.google.com/?q=Arashiro+Odontologia+Integrada",
    parkingNote: "Estacionamento próprio frontal para pacientes",
  },
  hours: "Segunda a Sexta: 08h às 18h | Sábado: sob consulta",
  // Leave blank until the clinic confirms the technical director and CRO-SP.
  technicalDirector: "",
  whatsappMessages: {
    general:
      "Olá! Vim pelo site da Arashiro Odontologia Integrada e gostaria de agendar uma avaliação com câmera intra-oral.",
    byTreatment: (treatment: string) =>
      `Olá! Vim pelo site da Arashiro Odontologia Integrada e gostaria de saber mais sobre ${treatment} e agendar uma avaliação.`,
  },
};

export function whatsappUrl(message = siteConfig.whatsappMessages.general) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const clinicPhotos = [
  { src: "/images/recepcao-marca.jpg", caption: "Uma chegada acolhedora" },
  { src: "/images/balcao-recepcao.jpg", caption: "Recepção Arashiro" },
  { src: "/images/sala-espera-cafe.jpg", caption: "Um espaço para esperar com calma" },
  { src: "/images/consultorio-monitor.jpg", caption: "Consultório com monitor integrado" },
  { src: "/images/fachada-clinica.jpg", caption: "A clínica e o estacionamento próprio" },
];
