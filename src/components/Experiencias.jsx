import Reveal from "./Reveal";
import { experiencias } from "../data/content";

// Each item gets a distinct span/offset so the grid reads as an editorial
// spread rather than a repeating card grid.
const layouts = [
  "md:col-span-7 md:row-span-2",
  "md:col-span-5 md:mt-16",
  "md:col-span-5 md:-mt-10",
  "md:col-span-7",
];

export default function Experiencias() {
  return (
    <section id="experiencias" className="bg-petroleo py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-24">
          <div>
            <Reveal>
              <span className="eyebrow text-blush">{experiencias.eyebrow}</span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="font-display text-paper text-3xl sm:text-4xl md:text-5xl font-light mt-5 max-w-lg">
                {experiencias.titulo}
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-6 md:gap-8">
          {experiencias.itens.map((item, i) => (
            <Reveal
              key={item.nome}
              delay={(i % 3) + 1}
              className={`group relative overflow-hidden ${layouts[i]}`}
            >
              <div className="relative w-full h-full aspect-[4/5] md:aspect-auto md:h-full min-h-[280px]">
                <img
                  src={item.imagem}
                  alt={`${item.nome} produzidos pela SB Eventos`}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/0 to-transparent transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-7 md:p-8">
                  <h3 className="font-display text-paper text-2xl md:text-3xl font-light">
                    {item.nome}
                  </h3>
                  <p className="text-paper/0 group-hover:text-paper/80 max-h-0 group-hover:max-h-20 overflow-hidden transition-all duration-500 text-sm mt-2 font-light">
                    {item.descricao}
                  </p>
                </div>
                <span className="absolute top-6 right-6 w-8 h-px bg-gold-light scale-x-0 group-hover:scale-x-100 origin-right transition-transform duration-500" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
