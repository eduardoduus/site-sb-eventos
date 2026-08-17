import Reveal from "./Reveal";
import { diferenciais } from "../data/content";

export default function Diferenciais() {
  return (
    <section className="relative bg-ink py-28 md:py-40 overflow-hidden">
      {/* faint oversized S)B cut mark echoing the logo's diagonal, as ambient texture */}
      <span
        aria-hidden="true"
        className="absolute -right-10 -top-10 font-display text-[22rem] leading-none text-paper/[0.03] select-none pointer-events-none"
      >
        )
      </span>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative">
        <div className="max-w-xl mb-16 md:mb-20">
          <Reveal>
            <span className="eyebrow text-blush">{diferenciais.eyebrow}</span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="font-display text-paper text-3xl sm:text-4xl md:text-5xl font-light mt-5">
              {diferenciais.titulo}
            </h2>
          </Reveal>
        </div>

        <div className="flex flex-col">
          {diferenciais.itens.map((frase, i) => (
            <Reveal
              key={frase}
              delay={(i % 3) + 1}
              className="group border-t border-paper/10 last:border-b py-6 md:py-8 flex items-baseline gap-6 md:gap-10"
            >
              <span className="font-display text-gold-light/60 text-sm md:text-base italic shrink-0 w-8">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-display text-paper text-xl sm:text-2xl md:text-4xl font-light transition-all duration-500 group-hover:pl-3 md:group-hover:pl-6 group-hover:text-gold-light">
                {frase}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
