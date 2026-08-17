import Reveal from "./Reveal";
import { ctaFinal } from "../data/content";
import { whatsappLink } from "../lib/whatsapp";

export default function CtaFinal() {
  return (
    <section id="contato" className="relative bg-petroleo-deep py-32 md:py-44 overflow-hidden">
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-40 bg-gold/40"
      />
      <div className="max-w-[800px] mx-auto px-6 md:px-10 text-center relative">
        <Reveal>
          <h2 className="font-display text-paper text-4xl sm:text-5xl md:text-6xl font-light">
            {ctaFinal.titulo}
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <p className="text-paper/70 mt-7 max-w-md mx-auto leading-relaxed font-light">
            {ctaFinal.texto}
          </p>
        </Reveal>
        <Reveal delay={2} className="mt-10">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border border-gold-light text-gold-light eyebrow px-10 py-4 transition-all duration-300 hover:bg-gold-light hover:text-petroleo-deep hover:tracking-[0.32em]"
          >
            {ctaFinal.ctaLabel}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
