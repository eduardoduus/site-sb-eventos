import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { depoimentos } from "../data/content";

export default function Depoimentos() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % depoimentos.length);
    }, 6500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="bg-paper py-28 md:py-40">
      <div className="max-w-[900px] mx-auto px-6 md:px-10 text-center">
        <Reveal>
          <span className="eyebrow text-gold">Depoimentos</span>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light mt-5 mb-16">
            Histórias que celebramos junto.
          </h2>
        </Reveal>

        <div className="relative min-h-[240px] md:min-h-[200px]">
          {depoimentos.map((dep, i) => (
            <blockquote
              key={dep.nome}
              className={`absolute inset-0 transition-opacity duration-700 ${
                i === index ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
              aria-hidden={i !== index}
            >
              <p className="font-display text-xl md:text-2xl font-light italic leading-relaxed text-ink/85">
                “{dep.texto}”
              </p>
              <footer className="mt-8">
                <span className="eyebrow text-petroleo">{dep.nome}</span>
                <span className="block text-ink/50 text-sm mt-1 font-light">
                  {dep.evento}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="flex items-center justify-center gap-3 mt-12">
          {depoimentos.map((dep, i) => (
            <button
              key={dep.nome}
              onClick={() => setIndex(i)}
              aria-label={`Ver depoimento de ${dep.nome}`}
              className={`h-1.5 rounded-full transition-all duration-400 ${
                i === index ? "w-8 bg-gold" : "w-1.5 bg-ink/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
