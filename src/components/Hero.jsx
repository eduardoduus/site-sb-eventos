import { ChevronDown } from "lucide-react";
import { hero } from "../data/content";
import { whatsappLink } from "../lib/whatsapp";
import logo from "../assets/logo-transparent.png";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative h-[100svh] min-h-[640px] w-full flex items-end overflow-hidden"
    >
      <img
        src={hero.imagem}
        alt="Casal celebrando o casamento em ambiente sofisticado ao entardecer"
        className="absolute inset-0 w-full h-full object-cover scale-105"
        style={{ animation: "heroZoom 18s ease-out forwards" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-ink/40" />
      <div className="absolute inset-0 bg-petroleo-deep/20" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-10 pb-20 md:pb-24">
        <img
          src={logo}
          alt="SB Eventos"
          className="h-16 md:h-20 w-auto mb-8 md:mb-10 opacity-0"
          style={{ animation: "fade 1.2s ease 0.3s forwards" }}
        />
        <h1
          className="font-display text-paper text-[2.4rem] leading-[1.08] sm:text-6xl md:text-7xl max-w-3xl opacity-0 font-light"
          style={{ animation: "fade 1.2s ease 0.5s forwards" }}
        >
          {hero.headline}
        </h1>
        <p
          className="text-paper/85 text-base md:text-lg mt-6 max-w-md leading-relaxed font-light opacity-0"
          style={{ animation: "fade 1.2s ease 0.8s forwards" }}
        >
          {hero.subtitulo}
        </p>
        <div
          className="mt-9 flex flex-wrap items-center gap-6 opacity-0"
          style={{ animation: "fade 1.2s ease 1.05s forwards" }}
        >
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gold text-paper eyebrow px-8 py-4 transition-all duration-300 hover:bg-gold-light hover:tracking-[0.32em]"
          >
            {hero.ctaLabel}
          </a>
        </div>
      </div>

      <a
        href="#sobre"
        aria-label="Continuar navegando"
        className="absolute bottom-8 right-6 md:right-10 z-10 text-paper/80 hover:text-paper transition-colors animate-bounce"
      >
        <ChevronDown size={28} strokeWidth={1.2} />
      </a>

      <style>{`
        @keyframes heroZoom {
          from { transform: scale(1.08); }
          to { transform: scale(1); }
        }
      `}</style>
    </section>
  );
}
