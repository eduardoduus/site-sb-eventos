import { Camera } from "lucide-react";
import Reveal from "./Reveal";
import { instagramSection, site } from "../data/content";

export default function InstagramSection() {
  return (
    <section className="bg-paper-warm py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <Reveal>
              <span className="eyebrow text-gold">{instagramSection.eyebrow}</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light mt-5 max-w-lg">
                {instagramSection.titulo}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={2}>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 eyebrow text-petroleo hover:text-gold transition-colors shrink-0"
            >
              <Camera size={16} strokeWidth={1.5} />
              {instagramSection.ctaLabel}
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {instagramSection.imagens.map((src, i) => (
            <Reveal
              key={src}
              delay={(i % 3) + 1}
              as="a"
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden block"
            >
              <img
                src={src}
                alt={`Publicação do Instagram da SB Eventos ${i + 1}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/30 transition-colors duration-500 flex items-center justify-center">
                <Camera
                  size={22}
                  strokeWidth={1.2}
                  className="text-paper opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
