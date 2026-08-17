import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "../data/content";
import logo from "../assets/logo-transparent.png";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-paper/95 backdrop-blur-sm py-3 shadow-[0_1px_0_0_rgba(35,31,32,0.08)]"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3 shrink-0" aria-label="SB Eventos — início">
          <img
            src={logo}
            alt="SB Eventos"
            className={`transition-all duration-500 w-auto ${scrolled ? "h-9" : "h-11"} ${
              scrolled ? "" : "drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]"
            }`}
          />
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`eyebrow transition-colors duration-300 relative group ${
                scrolled ? "text-ink" : "text-paper"
              }`}
            >
              {item.label}
              <span className="absolute left-0 -bottom-1.5 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <button
          onClick={() => setOpen(true)}
          className={`md:hidden ${scrolled ? "text-ink" : "text-paper"}`}
          aria-label="Abrir menu"
        >
          <Menu size={26} strokeWidth={1.5} />
        </button>
      </div>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-50 bg-petroleo transition-opacity duration-400 md:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex justify-between items-center px-6 py-6">
          <img src={logo} alt="SB Eventos" className="h-9" />
          <button onClick={() => setOpen(false)} className="text-paper" aria-label="Fechar menu">
            <X size={26} strokeWidth={1.5} />
          </button>
        </div>
        <nav className="flex flex-col items-center justify-center gap-8 mt-20">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="font-display text-3xl text-paper tracking-wide"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {item.label}
            </a>
          ))}
          <a
            href={`https://wa.me/${site.whatsappNumero}`}
            className="mt-6 eyebrow text-gold-light border border-gold-light px-8 py-3"
          >
            Fale conosco
          </a>
        </nav>
      </div>
    </header>
  );
}
