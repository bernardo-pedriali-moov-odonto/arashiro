import { Clock3, Eye, MapPin, Phone } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

const streetViewUrl =
  "https://www.google.com/local/place/fid/0x7c75b000e90da25:0x5f537c06c679724a/photosphere?iu=https://streetviewpixels-pa.googleapis.com/v1/thumbnail?panoid%3D1xc_G_YlSYvsBr37k-BqiA%26cb_client%3Dsearch.gws-prod.gps%26yaw%3D255.90361%26pitch%3D0%26thumbfov%3D100%26w%3D0%26h%3D0&ik=CAISFjF4Y19HX1lsU1l2c0JyMzdrLUJxaUE%3D&sa=X";

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Hadiant+Clinic%2C+R.+Blumenau%2C+360%2C+Eus%C3%A9bio%2C+CE";

const streetViewEmbed =
  "https://www.google.com/maps/embed?pb=!6m8!1m7!1s1xc_G_YlSYvsBr37k-BqiA!2m2!1d0!2d0!3f255.90361!4f0!5f0.7820865974627469";

const details = [
  {
    icon: MapPin,
    title: "Endereço",
    content: (
      <>
        R. Blumenau, 360 — Shopping Tirol
        <br />
        Eusébio, Ceará · 61760-320
      </>
    ),
  },
  {
    icon: Clock3,
    title: "Horário",
    content: (
      <>
        Seg–Sex: 08h às 18h
        <br />
        Sábado: 08h às 12h
      </>
    ),
  },
  {
    icon: Phone,
    title: "WhatsApp",
    content: "(85) 99937-8716",
  },
];

export function Location() {
  return (
    <section
      data-nav-theme="light"
      className="border-t border-[#3f3730]/10 bg-[#EFEEEB] py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20 lg:px-8">
        <FadeIn direction="right">
          <span className="editorial-label mb-4 block">COMO CHEGAR</span>
          <h2 className="section-title mb-5 max-w-xl text-[#3f3730]">
            Fácil de chegar,{" "}
            <span className="display-serif font-light italic text-[#a98a58]">
              quando você mais precisa.
            </span>
          </h2>
          <div className="mb-9 h-px w-10 bg-[#c9aa73]" />

          <div className="space-y-7">
            {details.map(({ icon: Icon, title, content }) => (
              <div key={title} className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#c9aa73]/45 text-[#a98a58]">
                  <Icon size={17} strokeWidth={1.5} />
                </div>
                <div className="pt-0.5">
                  <h3 className="mb-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#a98a58]">
                    {title}
                  </h3>
                  <div className="text-sm leading-relaxed text-[#3f3730]/75">{content}</div>
                </div>
              </div>
            ))}
          </div>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-3 border border-[#3f3730]/35 px-6 py-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#3f3730] transition hover:border-[#3f3730] hover:bg-[#3f3730] hover:text-white"
          >
            <MapPin size={14} />
            Ver no Google Maps
            <span aria-hidden="true">→</span>
          </a>
        </FadeIn>

        <FadeIn delay={0.15} direction="left">
          <div className="border border-[#3f3730]/12 bg-white p-2 shadow-[0_20px_60px_rgba(63,55,48,0.09)]">
            <div className="relative aspect-[4/3] min-h-[360px] overflow-hidden bg-[#d8d3cb] sm:aspect-[16/10]">
              <iframe
                src={streetViewEmbed}
                title="Street View da Hadiant Clinic"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              href={streetViewUrl}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 bg-[#211e1a] px-5 py-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#EFDCB5] transition hover:bg-[#3f3730]"
            >
              <Eye size={15} />
              Ver no Street View
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}