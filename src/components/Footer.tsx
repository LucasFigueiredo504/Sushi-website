import { Instagram, Facebook, Mail, MapPin, Phone } from "lucide-react";
import logo from "../assets/logo_text.png";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Yakihouse", href: "#yakisoba" },
  { label: "Sobre nós", href: "#about" },
  { label: "Faça seu pedido", href: "#reserva" },
];

const socials = [
  { Icon: Instagram, href: "#", label: "Instagram" },
  { Icon: Facebook, href: "#", label: "Facebook" },
  { Icon: Mail, href: "mailto:contato@murazaki.com.br", label: "Email" },
];

const contacts = [
  { Icon: MapPin, text: "Abaetetuba, PA\nBrasil" },
  { Icon: Phone, text: "+55 (91) 9 9999-9999" },
  { Icon: Mail, text: "contato@murazaki.com.br" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black">
      {/* Decorative kanji */}
      <div
        className="absolute right-0 bottom-0 pointer-events-none select-none font-display leading-none opacity-[0.03] text-accent translate-x-[10%] translate-y-[20%]"
        style={{ fontSize: "clamp(18rem, 40vw, 36rem)" }}
        aria-hidden="true"
      >
        鮨
      </div>

      {/* Main grid */}
      <div className="relative max-w-6xl mx-auto px-8 pt-20 pb-12 grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Brand */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <img
            src={logo}
            alt="Murazaki"
            className="w-32 h-auto object-contain opacity-90"
          />

          <div className="flex gap-4">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="text-white/30 hover:text-accent transition-colors duration-200"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        {/* Nav */}
        <div className="md:col-span-2 md:col-start-6 flex flex-col gap-2">
          <p className="font-condensed font-semibold text-accent text-[0.65rem] tracking-[0.2em] mb-4">
            NAVEGAR
          </p>
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="font-condensed text-white/40 hover:text-white text-[0.9rem] transition-colors duration-200"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Contact */}
        <div className="md:col-span-3 md:col-start-9 flex flex-col gap-4">
          <p className="font-condensed font-semibold text-accent text-[0.65rem] tracking-[0.2em] mb-1">
            CONTATO
          </p>
          {contacts.map(({ Icon, text }) => (
            <div key={text} className="flex gap-3 items-start">
              <Icon size={13} className="text-accent/70 mt-[3px] shrink-0" />
              <span className="font-body text-white/40 text-[0.85rem] leading-relaxed whitespace-pre-line">
                {text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div
        className="mx-8 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(255,122,0,0.18) 30%, rgba(255,122,0,0.18) 70%, transparent)",
        }}
      />

      {/* Bottom bar */}
      <div className="max-w-6xl mx-auto px-8 py-5 flex flex-wrap items-center justify-between gap-3">
        <span className="font-condensed text-white/25 text-[0.7rem] tracking-[0.06em]">
          © {new Date().getFullYear()} Murazaki Sushi Premium — Todos os
          direitos reservados.
        </span>

        <a
          href="https://next-frontend-portifolio.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-condensed text-white/25 hover:text-white/50 text-[0.7rem] tracking-[0.06em] transition-colors duration-200"
        >
          Desenvolvido por{" "}
          <span className="text-accent/80">Lucas Figueiredo</span>
        </a>
      </div>
    </footer>
  );
}
