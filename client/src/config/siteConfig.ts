export interface SpecialistProfile {
  name: string;
  specialty: string;
  cro?: string;
  role?: string;
  bio: string;
  photo?: string;
  photoAlt?: string;
}

export const siteConfig = {
  brandName: "Arashiro Odontologia Integrada",
  yearsOfExperience: "Mais de 20 anos",
  whatsappNumber: "5511943070808",
  whatsappDisplay: "(11) 94307-0808",
  secondaryPhones: ["(11) 2707-5777"],
  instagramUrl: "https://www.instagram.com/arashiroodonto/",
  instagramHandle: "@arashiroodonto",
  address: {
    street: "Avenida Doutor Ricardo Frederico Martins da Costa Carvalho, 384",
    cityState: "São Paulo - SP",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Avenida+Doutor+Ricardo+Frederico+Martins+da+Costa+Carvalho+384+Sao+Paulo+SP",
    parkingNote: "Estacionamento próprio frontal para pacientes",
  },
  hours: "Segunda a Sexta: 08:00 às 20:00 | Sábado: 08:00 às 12:00",
  technicalDirector: "Responsável Técnico: Dr. Cassiano Arashiro — CRO-SP 41907",
  specialists: [
    {
      name: "Dr. João Vitor Arashiro",
      specialty: "Especialista em Dentística e Prótese",
      cro: "CRO-SP 177044",
      bio: "Dedicado à reabilitação funcional e estética do sorriso com restaurações e próteses planejadas com precisão e naturalidade.",
      photo: "/images/dr-joao-vitor-arashiro.jpg",
      photoAlt: "Dr. João Vitor Arashiro — Especialista em Dentística e Prótese",
    },
    {
      name: "Dr. Cassiano Arashiro",
      specialty: "Especialista em Ortodontia",
      cro: "CRO-SP 41907",
      role: "Responsável Técnico",
      bio: "Atuação focada no alinhamento dentário e no equilíbrio da mordida, integrando planejamento ortodôntico ao cuidado completo da clínica.",
      photo: "/images/dr-cassiano-arashiro.jpg",
      photoAlt: "Dr. Cassiano Arashiro — Especialista em Ortodontia",
    },
  ] as SpecialistProfile[],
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
