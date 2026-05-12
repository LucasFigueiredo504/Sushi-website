import { Instagram, Facebook, Mail, MapPin, Phone, Clock } from "lucide-react";

const navLinks = ["Menu", "Yakisoba", "Sobre nós", "Reservar", "Gift Cards"];

const hours = [
  { day: "Seg – Qui", time: "18h – 23h" },
  { day: "Sex – Sáb", time: "18h – 00h" },
  { day: "Domingo", time: "17h – 22h" },
];

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "var(--color-black)",
        borderTop: "1px solid var(--color-brand-dark)",
      }}
    >
      <div className="max-w-6xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="md:col-span-1 flex flex-col gap-4">
          <div>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                color: "var(--color-accent-lt)",
                fontSize: "1.5rem",
                letterSpacing: "0.04em",
              }}
            >
              Murazaki
            </p>
            <p
              style={{
                fontFamily: "var(--font-condensed)",
                fontWeight: 500,
                color: "var(--color-sage-lt)",
                fontSize: "0.7rem",
                letterSpacing: "0.15em",
              }}
            >
              Sushi Premium
            </p>
          </div>
          <p
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--color-gray-500)",
              fontSize: "0.88rem",
              lineHeight: 1.7,
              fontStyle: "italic",
            }}
          >
            Culinária japonesa feita com carinho, enraizada na tradição.
          </p>
          {/* Social icons */}
          <div className="flex gap-3 mt-1">
            {[Instagram, Facebook, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                style={{
                  color: "var(--color-sage-lt)",
                  transition: "color 0.2s",
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: "var(--radius-md)",
                  padding: "7px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--color-accent-lt)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--color-sage-lt)")
                }
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-col gap-3">
          <p
            style={{
              fontFamily: "var(--font-condensed)",
              fontWeight: 600,
              color: "var(--color-white)",
              fontSize: "0.72rem",
              letterSpacing: "0.15em",
              marginBottom: "0.5rem",
            }}
          >
            Navegar
          </p>
          {navLinks.map((l) => (
            <a
              key={l}
              href="#"
              style={{
                fontFamily: "var(--font-condensed)",
                fontWeight: 400,
                color: "var(--color-gray-500)",
                fontSize: "0.92rem",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--color-accent-lt)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--color-gray-500)")
              }
            >
              {l}
            </a>
          ))}
        </div>

        {/* Hours */}
        <div className="flex flex-col gap-3">
          <p
            style={{
              fontFamily: "var(--font-condensed)",
              fontWeight: 600,
              color: "var(--color-white)",
              fontSize: "0.72rem",
              letterSpacing: "0.15em",
              marginBottom: "0.5rem",
            }}
          >
            <Clock
              size={12}
              style={{ display: "inline", marginRight: "6px" }}
            />
            Horários
          </p>
          {hours.map((h) => (
            <div
              key={h.day}
              className="flex justify-between gap-4"
              style={{ maxWidth: "200px" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-condensed)",
                  fontWeight: 500,
                  color: "var(--color-gray-500)",
                  fontSize: "0.85rem",
                }}
              >
                {h.day}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  color: "var(--color-gray-300)",
                  fontSize: "0.85rem",
                }}
              >
                {h.time}
              </span>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-4">
          <p
            style={{
              fontFamily: "var(--font-condensed)",
              fontWeight: 600,
              color: "var(--color-white)",
              fontSize: "0.72rem",
              letterSpacing: "0.15em",
              marginBottom: "0.5rem",
            }}
          >
            Contato
          </p>
          {[
            {
              Icon: MapPin,
              text: "Rua das Flores, 210\nSão Paulo – SP",
            },
            {
              Icon: Phone,
              text: "+55 (11) 9 9999-9999",
            },
            {
              Icon: Mail,
              text: "contato@murazaki.com.br",
            },
          ].map(({ Icon, text }) => (
            <div key={text} className="flex gap-3 items-start">
              <Icon
                size={14}
                style={{
                  color: "var(--color-accent)",
                  marginTop: "3px",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  color: "var(--color-gray-500)",
                  fontSize: "0.88rem",
                  lineHeight: 1.55,
                  whiteSpace: "pre-line",
                }}
              >
                {text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: "1px solid var(--color-gray-700)",
          padding: "1.2rem 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-condensed)",
            fontWeight: 400,
            color: "var(--color-gray-500)",
            fontSize: "0.7rem",
            letterSpacing: "0.06em",
          }}
        >
          © {new Date().getFullYear()} Murazaki Sushi Premium. Todos os direitos
          reservados.
        </span>
        <span
          style={{
            fontFamily: "var(--font-condensed)",
            fontWeight: 400,
            color: "var(--color-gray-500)",
            fontSize: "0.7rem",
            letterSpacing: "0.06em",
          }}
        >
          Feito com precisão e carinho 🍣
        </span>
      </div>
    </footer>
  );
}
