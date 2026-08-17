import { useEffect, useState, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import { galeria } from "../data/content";

// Varying spans create a masonry / editorial feel without a plugin.
const spans = [
  "md:row-span-2",
  "",
  "md:row-span-2",
  "",
  "",
  "md:row-span-2",
  "",
  "",
  "",
];

export default function Galeria() {
  const [activeIndex, setActiveIndex] = useState(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i + 1) % galeria.length)),
    []
  );
  const prev = useCallback(
    () =>
      setActiveIndex((i) =>
        i === null ? null : (i - 1 + galeria.length) % galeria.length
      ),
    []
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, close, next, prev]);

  return (
    <section id="galeria" className="bg-paper-warm py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="mb-14 md:mb-20 max-w-xl">
          <Reveal>
            <span className="eyebrow text-gold">Galeria</span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light mt-5">
              Instantes que contamos em imagens.
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
          {galeria.map((src, i) => (
            <Reveal
              key={src}
              delay={(i % 3) + 1}
              className={`relative overflow-hidden cursor-pointer group ${spans[i] || ""}`}
              onClick={() => setActiveIndex(i)}
              role="button"
              tabIndex={0}
              aria-label={`Ampliar imagem ${i + 1} da galeria`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setActiveIndex(i);
              }}
            >
              <img
                src={src}
                alt={`Momento de evento produzido pela SB Eventos ${i + 1}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
              />
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors duration-500" />
            </Reveal>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[60] bg-ink/95 flex items-center justify-center p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          onClick={close}
        >
          <button
            onClick={close}
            aria-label="Fechar"
            className="absolute top-6 right-6 text-paper/80 hover:text-paper"
          >
            <X size={30} strokeWidth={1.2} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Imagem anterior"
            className="absolute left-3 md:left-8 text-paper/70 hover:text-paper"
          >
            <ChevronLeft size={34} strokeWidth={1} />
          </button>
          <img
            src={galeria[activeIndex]}
            alt={`Imagem ampliada ${activeIndex + 1} da galeria SB Eventos`}
            className="max-h-[85vh] max-w-[90vw] object-contain animate-[fade_0.4s_ease]"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Próxima imagem"
            className="absolute right-3 md:right-8 text-paper/70 hover:text-paper"
          >
            <ChevronRight size={34} strokeWidth={1} />
          </button>
        </div>
      )}
    </section>
  );
}
