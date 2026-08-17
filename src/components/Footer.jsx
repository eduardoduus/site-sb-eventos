import { Camera, Mail, MapPin, Phone } from "lucide-react";
import { nav, site } from "../data/content";
import { whatsappLink } from "../lib/whatsapp";
import logo from "../assets/logo-transparent.png";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper pt-20 pb-8">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-12 md:gap-8 pb-16 border-b border-paper/10">
          <div className="md:col-span-4">
            <img src={logo} alt="SB Eventos" className="h-11 mb-6" />
            <p className="text-paper/60 text-sm leading-relaxed font-light max-w-xs">
              {site.descricaoCurta}
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-6">
            <span className="eyebrow text-gold-light">Navegação</span>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-paper/70 hover:text-paper text-sm font-light transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <span className="eyebrow text-gold-light">Contato</span>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-paper/70 hover:text-paper text-sm font-light transition-colors"
                >
                  <Phone size={15} strokeWidth={1.5} /> {site.telefone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 text-paper/70 hover:text-paper text-sm font-light transition-colors"
                >
                  <Mail size={15} strokeWidth={1.5} /> {site.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-paper/70 text-sm font-light">
                <MapPin size={15} strokeWidth={1.5} /> {site.endereco}
              </li>
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-paper/70 hover:text-paper text-sm font-light transition-colors"
                >
                  <Camera size={15} strokeWidth={1.5} /> {site.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-paper/40 text-xs font-light">
            © {new Date().getFullYear()} {site.nome}. Todos os direitos reservados.
          </p>
          <p className="text-paper/40 text-xs font-light">
            Feito com cuidado para celebrar cada história.
          </p>
        </div>
      </div>
    </footer>
  );
}
