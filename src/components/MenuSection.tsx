import { ArrowRight } from "lucide-react";
import FadeUp from "./FadeUp";
import ink_stroke from "../assets/black_ink.svg";

const menuItems = [
  {
    name: "Dragon Roll",
    desc: "Shrimp tempura, avocado, cucumber topped with fresh salmon & tobiko",
    price: "R$ 68",
    img: "https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=600&q=80",
  },
  {
    name: "Spicy Tuna Gunkan",
    desc: "Marinated bluefin tuna, sriracha aioli, crispy shallots",
    price: "R$ 54",
    img: "https://images.unsplash.com/photo-1562802378-063ec186a863?w=600&q=80",
  },
  {
    name: "Veggie Tempura Maki",
    desc: "Sweet potato, shiitake, asparagus in light tempura batter",
    price: "R$ 42",
    img: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&q=80",
  },
  {
    name: "Omakase Nigiri (8 pcs)",
    desc: "Chef's daily selection of premium fish on hand-pressed shari rice",
    price: "R$ 110",
    img: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=600&q=80",
  },
];

export default function MenuSection() {
  return (
    <section
      id="menu"
      className="relative py-28 px-6"
      style={{ backgroundColor: "#f4f4f5" }}
    >
      {/* Section header */}
      <div className="text-center mb-20">
        <FadeUp>
          <p
            style={{
              fontFamily: "var(--font-condensed)",
              fontWeight: 600,
              color: "var(--color-brand-mid)",
              fontSize: "0.75rem",
              letterSpacing: "0.18em",
              marginBottom: "0.8rem",
            }}
          >
            Seleção Especial
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              color: "var(--color-dark)",
              fontSize: "clamp(2.2rem, 5vw, 4rem)",
              letterSpacing: "0.01em",
            }}
          >
            Nossos Favoritos
          </h2>
          <img
            src={ink_stroke}
            alt=""
            aria-hidden="true"
            className="w-32 mb-7 opacity-90 mx-auto"
          />
        </FadeUp>
      </div>

      {/* Cards grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {menuItems.map((item, i) => (
          <FadeUp key={item.name} delay={i * 0.12}>
            <div
              className="group relative flex flex-col overflow-hidden h-full"
              style={{
                background: "#ffffff",
                border: "1px solid #e4e4e7",
                borderRadius: "var(--radius-lg)",
              }}
            >
              {/* Image */}
              <div
                className="relative h-52 overflow-hidden flex-shrink-0"
                style={{
                  borderRadius: "var(--radius-lg) var(--radius-lg) 0 0",
                }}
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 60%)",
                  }}
                />
              </div>

              {/* Text */}
              <div className="flex flex-col flex-1 p-5 gap-2">
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    color: "var(--color-dark)",
                    fontSize: "1.05rem",
                    letterSpacing: "0.01em",
                  }}
                >
                  {item.name}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    color: "var(--color-gray-500)",
                    fontSize: "0.85rem",
                    lineHeight: 1.55,
                    flex: 1,
                    fontStyle: "italic",
                  }}
                >
                  {item.desc}
                </p>
                <div className="flex items-center justify-between mt-3">
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "var(--color-brand-mid)",
                      fontSize: "1.1rem",
                    }}
                  >
                    {item.price}
                  </span>
                  <button
                    style={{
                      fontFamily: "var(--font-condensed)",
                      fontWeight: 600,
                      color: "var(--color-gray-500)",
                      border: "1px solid #d4d4d8",
                      fontSize: "0.72rem",
                      letterSpacing: "0.08em",
                      padding: "5px 14px",
                      background: "transparent",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      borderRadius: "var(--radius-pill)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "var(--color-accent)";
                      e.currentTarget.style.color = "var(--color-white)";
                      e.currentTarget.style.borderColor = "var(--color-accent)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "var(--color-gray-500)";
                      e.currentTarget.style.borderColor = "#d4d4d8";
                    }}
                  >
                    Adicionar
                  </button>
                </div>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>

      {/* See full menu CTA */}
      <FadeUp delay={0.4}>
        <div className="flex justify-center mt-16">
          <a
            href="#"
            className="inline-flex items-center gap-3"
            style={{
              fontFamily: "var(--font-condensed)",
              fontWeight: 600,
              color: "var(--color-accent)",
              border: "2px solid var(--color-accent)",
              letterSpacing: "0.1em",
              fontSize: "0.85rem",
              padding: "0.9rem 3rem",
              borderRadius: "var(--radius-pill)",
              transition: "all 0.25s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--color-accent)";
              e.currentTarget.style.color = "var(--color-white)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "var(--color-accent)";
            }}
          >
            Ver Cardápio Completo <ArrowRight size={14} />
          </a>
        </div>
      </FadeUp>
    </section>
  );
}
