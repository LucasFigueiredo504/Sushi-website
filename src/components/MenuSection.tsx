import { ArrowRight, ArrowUpRight } from "lucide-react";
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
    <section id="menu" className="relative py-28 px-6 bg-zinc-100">
      {/* Header */}
      <div className="text-center mb-16">
        <FadeUp>
          <p
            className="font-condensed font-semibold text-[0.7rem] tracking-[0.2em] mb-3"
            style={{ color: "var(--color-brand-mid)" }}
          >
            Seleção Especial
          </p>
          <h2
            className="font-display font-black leading-none"
            style={{
              color: "var(--color-dark)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              letterSpacing: "-0.01em",
            }}
          >
            Nossos Favoritos
          </h2>
          <img
            src={ink_stroke}
            alt=""
            aria-hidden="true"
            className="w-28 opacity-90 mt-4 mx-auto"
          />
        </FadeUp>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
        {menuItems.map((item, i) => (
          <FadeUp key={item.name} delay={i * 0.12}>
            <div className="group flex flex-col items-center text-center">
              {/* Image — taller aspect ratio for more visual presence */}
              <div
                className="relative overflow-hidden w-full aspect-[3/4] mb-5 transition-transform duration-500 group-hover:scale-[1.02]"
                style={{ borderRadius: "28px" }}
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Title */}
              <div className="flex items-center justify-center gap-2 mb-1 w-full">
                <h3
                  className="font-display font-black"
                  style={{
                    color: "var(--color-dark)",
                    fontSize: "clamp(0.95rem, 2vw, 1.15rem)",
                    letterSpacing: "-0.01em",
                    lineHeight: 1.2,
                  }}
                >
                  {item.name}
                </h3>
              </div>

              <p
                className="font-body italic leading-relaxed"
                style={{ color: "var(--color-sage)", fontSize: "0.82rem" }}
              >
                {item.desc}
              </p>
            </div>
          </FadeUp>
        ))}
      </div>

      {/* CTA */}
      <FadeUp delay={0.4}>
        <div className="flex justify-center mt-14">
          <a
            href="https://drive.google.com/file/d/13Hh4AYg0m_TCMPergZZMf9_btFw4rojF/view?usp=drivesdk"
            target="blank"
            className="font-condensed font-semibold text-[0.85rem] tracking-[0.1em] uppercase inline-flex items-center gap-2 border transition-all duration-200 hover:bg-accent hover:text-white hover:border-accent"
            style={{
              color: "var(--color-accent)",
              borderColor: "var(--color-accent)",
              padding: "0.85rem 2.75rem",
              borderRadius: "var(--radius-pill)",
            }}
          >
            Ver Cardápio Completo <ArrowUpRight size={14} />
          </a>
        </div>
      </FadeUp>
    </section>
  );
}
