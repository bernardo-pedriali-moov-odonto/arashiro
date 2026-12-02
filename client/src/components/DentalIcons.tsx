interface DentalIconProps {
  size?: number;
  strokeWidth?: number;
  className?: string;
}

const baseProps = (size: number, strokeWidth: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className,
  "aria-hidden": true as const,
});

/** Limpeza e Prevenção: dente limpo com brilho */
export function ToothSparkleIcon({ size = 24, strokeWidth = 1.35, className }: DentalIconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M7.5 4.5C5.2 4.5 3.8 6.4 4.1 9c.3 2.3 1.4 4.4 1.9 7.6.3 1.9 1.1 3.4 2.1 3.4 1 0 1.4-1.5 1.9-3.2.3-1 .8-1.3 1.5-1.3s1.2.3 1.5 1.3c.5 1.7.9 3.2 1.9 3.2 1 0 1.8-1.5 2.1-3.4.4-2.5 1.1-4.3 1.6-6.2" />
      <path d="M7.5 4.5c1.3 0 2.3.7 4 .7 1.3 0 2.2-.4 3.2-.6" />
      <path d="M18.5 3v4" />
      <path d="M16.5 5h4" />
    </svg>
  );
}

/** Restaurações em Geral: dente com camada restauradora estética na coroa */
export function ToothRestoreIcon({ size = 24, strokeWidth = 1.35, className }: DentalIconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M7.5 4C5 4 3.5 6 3.8 8.8c.3 2.5 1.5 4.7 2 8 .3 2 1.2 3.2 2.2 3.2s1.5-1.5 2-3.3c.3-1 .9-1.4 2-1.4s1.7.4 2 1.4c.5 1.8 1 3.3 2 3.3s1.9-1.2 2.2-3.2c.5-3.3 1.7-5.5 2-8C20.5 6 19 4 16.5 4c-1.5 0-2.7.8-4.5.8S9 4 7.5 4Z" />
      <path d="M8 9.2c1.2.9 2.6 1.3 4 1.3s2.8-.4 4-1.3" />
      <path d="M12 6.8v3.7" />
    </svg>
  );
}

/** Implantes Dentários: coroa dentária integrada ao pino/parafuso de implante */
export function DentalImplantIcon({ size = 24, strokeWidth = 1.35, className }: DentalIconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M8 3.5C6.1 3.5 5 4.9 5.3 7c.3 2 1.2 4 3.2 4.5h7c2-.5 2.9-2.5 3.2-4.5.3-2.1-.8-3.5-2.7-3.5-1.3 0-2.3.7-4 .7s-2.7-.7-4-.7Z" />
      <path d="M9.5 11.5v2h5v-2" />
      <path d="M9.5 13.5l.8 6.2c.1.7.7 1.3 1.4 1.3h.6c.7 0 1.3-.6 1.4-1.3l.8-6.2" />
      <path d="M9.2 15.8l5.6-.9" />
      <path d="M9.6 18.4l4.8-.8" />
    </svg>
  );
}

/** Próteses em Geral: arco protético / coroas alinhadas sob medida */
export function DentalProsthesisIcon({ size = 24, strokeWidth = 1.35, className }: DentalIconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <rect x="3" y="6.5" width="5.2" height="7" rx="2.2" />
      <rect x="9.4" y="5.5" width="5.2" height="8" rx="2.2" />
      <rect x="15.8" y="6.5" width="5.2" height="7" rx="2.2" />
      <path d="M3.5 16.8c2.2 1.4 5.2 2.2 8.5 2.2s6.3-.8 8.5-2.2" />
    </svg>
  );
}

/** Aparelho Ortodôntico: dentes alinhados com bráquetes e fio ortodôntico */
export function BracesIcon({ size = 24, strokeWidth = 1.35, className }: DentalIconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M3 12h18" />
      <rect x="4.5" y="7" width="6.5" height="10" rx="2.2" />
      <rect x="13" y="7" width="6.5" height="10" rx="2.2" />
      <rect x="6.6" y="10.8" width="2.3" height="2.4" rx=".5" />
      <rect x="15.1" y="10.8" width="2.3" height="2.4" rx=".5" />
    </svg>
  );
}

/** Tratamento de Canal (Endodontia): dente com canais radiculares em destaque */
export function RootCanalIcon({ size = 24, strokeWidth = 1.35, className }: DentalIconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M7.5 4C5 4 3.5 6 3.8 8.8c.3 2.5 1.5 4.7 2 8 .3 2 1.2 3.2 2.2 3.2s1.5-1.5 2-3.3c.3-1 .9-1.4 2-1.4s1.7.4 2 1.4c.5 1.8 1 3.3 2 3.3s1.9-1.2 2.2-3.2c.5-3.3 1.7-5.5 2-8C20.5 6 19 4 16.5 4c-1.5 0-2.7.8-4.5.8S9 4 7.5 4Z" />
      <path d="M12 8.2v3.3" />
      <path d="M12 11.5c-1.8.4-2.8 2.2-3.4 5.5" />
      <path d="M12 11.5c1.8.4 2.8 2.2 3.4 5.5" />
    </svg>
  );
}

/** Cirurgias Simples e de Siso: molar/siso com símbolo clínico de cuidado seguro */
export function OralSurgeryIcon({ size = 24, strokeWidth = 1.35, className }: DentalIconProps) {
  return (
    <svg {...baseProps(size, strokeWidth, className)}>
      <path d="M7.5 5C5.2 5 3.8 6.8 4.1 9.3c.3 2.2 1.4 4.2 1.9 7.3.3 1.8 1.1 3.4 2.1 3.4s1.4-1.5 1.9-3.1c.3-.9.8-1.3 1.5-1.3s1.2.4 1.5 1.3c.5 1.6.9 3.1 1.9 3.1 1 0 1.8-1.6 2.1-3.4.3-1.8.7-3.4 1.1-4.8" />
      <path d="M7.5 5c1.3 0 2.3.7 4 .7.8 0 1.4-.1 2-.3" />
      <circle cx="17.5" cy="6.5" r="3.5" />
      <path d="M17.5 5v3" />
      <path d="M16 6.5h3" />
    </svg>
  );
}
