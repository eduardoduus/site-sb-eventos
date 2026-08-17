import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { servicos } from "../data/content";

export default function Servicos() {
  return (
    <section id="servicos" className="bg-paper py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="mb-16 md:mb-24 max-w-xl">
          <Reveal>
            <span className="eyebrow text-gold">{servicos.eyebrow}</span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light mt-5">
              {servicos.titulo}
            </h2>
          </Reveal>
        </div>

        <div className="border-t border-ink/10">
          {servicos.itens.map((item, i) => (
            <Reveal
              as="a"
              href="#contato"
              key={item.numero}
              delay={(i % 3) + 1}
              className="group grid md:grid-cols-12 items-center gap-6 md:gap-8 border-b border-ink/10 py-8 md:py-10"
            >
              <span className="md:col-span-1 font-display text-2xl text-gold/80 font-light">
                {item.numero}
              </span>

              <div className="md:col-span-3 overflow-hidden aspect-[4/3] order-1 md:order-none">
                <img
                  src={item.imagem}
                  alt={item.nome}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <h3 className="md:col-span-4 font-display text-2xl md:text-3xl font-light">
                {item.nome}
              </h3>

              <p className="md:col-span-3 text-ink/65 text-sm leading-relaxed font-light">
                {item.descricao}
              </p>

              <div className="md:col-span-1 flex md:justify-end">
                <span className="inline-flex items-center gap-2 eyebrow text-petroleo group-hover:text-gold transition-colors">
                  <span className="hidden md:inline">Saiba mais</span>
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
