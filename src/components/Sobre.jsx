import Reveal from "./Reveal";
import { sobre } from "../data/content";

export default function Sobre() {
  return (
    <section id="sobre" className="relative bg-paper py-28 md:py-40 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-y-14 gap-x-8 items-center">
        <Reveal
          as="div"
          className="md:col-span-6 lg:col-span-5 md:col-start-1 relative order-2 md:order-1"
        >
          <div className="relative">
            <div className="absolute -top-5 -left-5 w-full h-full border border-gold/70 -z-10" />
            <img
              src={sobre.imagem}
              alt="Detalhe de decoração sofisticada de casamento preparada pela SB Eventos"
              className="w-full aspect-[4/5] object-cover"
              loading="lazy"
            />
          </div>
        </Reveal>

        <div className="md:col-span-6 md:col-start-7 lg:col-span-6 lg:col-start-7 order-1 md:order-2">
          <Reveal>
            <span className="eyebrow text-gold">{sobre.eyebrow}</span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-[1.15] font-light mt-5 max-w-xl">
              {sobre.titulo}
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="text-ink/70 leading-relaxed mt-7 max-w-lg font-light">
              {sobre.texto}
            </p>
          </Reveal>
          <Reveal delay={3} className="mt-9 flex items-center gap-4">
            <span className="h-px w-14 bg-gold" />
            <span className="eyebrow text-petroleo">Desde o primeiro encontro</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
