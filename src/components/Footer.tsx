import { Instagram, Facebook, Mail, MapPin, Phone } from "lucide-react";
import logo from "../assets/logo_text.png";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Yakisoba", href: "#yakisoba" },
  { label: "Sobre nós", href: "#about" },
  { label: "Faça seu pedido", href: "#reserva" },
];

const socials = [
  { Icon: Instagram, href: "#", label: "Instagram" },
  { Icon: Facebook, href: "#", label: "Facebook" },
  { Icon: Mail, href: "mailto:contato@murazaki.com.br", label: "Email" },
];

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ backgroundColor: "var(--color-black)" }}
    >
      {/* Large decorative kanji */}
      <div
        className="absolute right-0 bottom-0 pointer-events-none select-none font-display leading-none opacity-[0.03]"
        style={{
          fontSize: "clamp(18rem, 40vw, 36rem)",
          color: "var(--color-accent)",
          lineHeight: 1,
          transform: "translate(10%, 20%)",
        }}
        aria-hidden="true"
      >
        鮨
      </div>

      {/* Main grid */}
      <div className="relative max-w-6xl mx-auto px-8 pt-20 pb-12 grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Brand column */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <img
            src={logo}
            alt="Murazaki"
            className="w-32 h-auto object-contain opacity-90"
          />

          {/* Social icons */}
          <div className="flex gap-2 mt-1">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="group flex items-center justify-center w-9 h-9 transition-all duration-200"
                style={{
                  border: "1px solid var(--color-brand-dark)",
                  borderRadius: "var(--radius-md)",
                  color: "var(--color-gray-300)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--color-accent)";
                  (e.currentTarget as HTMLElement).style.color =
                    "var(--color-accent)";
                  (e.currentTarget as HTMLElement).style.background =
                    "rgba(var(--color-accent-rgb, 180,30,30), 0.08)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--color-brand-dark)";
                  (e.currentTarget as HTMLElement).style.color =
                    "var(--color-gray-300)";
                  (e.currentTarget as HTMLElement).style.background =
                    "transparent";
                }}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Navigation column */}
        <div className="md:col-span-2 md:col-start-6 flex flex-col gap-2">
          <p
            className="font-condensed font-semibold mb-3"
            style={{
              color: "var(--color-white)",
              fontSize: "0.7rem",
              letterSpacing: "0.18em",
            }}
          >
            NAVEGAR
          </p>
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="group inline-flex items-center gap-1.5 transition-colors duration-200"
              style={{
                fontFamily: "var(--font-condensed)",
                fontWeight: 400,
                color: "var(--color-gray-300)",
                fontSize: "0.9rem",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--color-accent)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--color-gray-300)")
              }
            >
              {label}
            </a>
          ))}
        </div>

        {/* Contact column */}
        <div className="md:col-span-2 md:col-start-9 flex flex-col gap-4">
          <p
            className="font-condensed font-semibold mb-1"
            style={{
              color: "var(--color-white)",
              fontSize: "0.7rem",
              letterSpacing: "0.18em",
            }}
          >
            CONTATO
          </p>
          {[
            { Icon: MapPin, text: "Abaetetuba, PA\nBrasil" },
            { Icon: Phone, text: "+55 (91) 9 9999-9999" },
            { Icon: Mail, text: "contato@murazaki.com.br" },
          ].map(({ Icon, text }) => (
            <div key={text} className="flex gap-2.5 items-start">
              <Icon
                size={13}
                style={{
                  color: "var(--color-accent)",
                  marginTop: "3px",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  color: "var(--color-gray-300)",
                  fontSize: "0.85rem",
                  lineHeight: 1.6,
                  whiteSpace: "pre-line",
                }}
              >
                {text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div
        className="mx-8"
        style={{ borderTop: "1px solid var(--color-brand-dark)" }}
      />

      {/* Bottom bar */}
      <div className="max-w-6xl mx-auto px-8 py-5 flex flex-wrap items-center justify-between gap-3">
        <span
          style={{
            fontFamily: "var(--font-condensed)",
            color: "var(--color-gray-300)",
            fontSize: "0.7rem",
            letterSpacing: "0.06em",
          }}
        >
          © {new Date().getFullYear()} Murazaki Sushi Premium — Todos os
          direitos reservados.
        </span>

        {/* Developer credit */}
        <a
          href="https://next-frontend-portifolio.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 transition-colors duration-200"
          style={{
            fontFamily: "var(--font-condensed)",
            color: "var(--color-gray-300)",
            fontSize: "0.7rem",
            letterSpacing: "0.06em",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = "var(--color-accent)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "var(--color-gray-300)")
          }
        >
          Desenvolvido por{" "}
          <span style={{ color: "var(--color-accent-lt)" }}>
            Lucas Figueiredo
          </span>
        </a>
      </div>
    </footer>
  );
}
