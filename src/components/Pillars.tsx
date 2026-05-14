import { Leaf, ShieldCheck, SlidersHorizontal, Zap } from "lucide-react";
import FadeUp from "./FadeUp";
import ink_stroke from "../assets/black_ink.svg";
import sushi from "../assets/sushi_7.jpg";
import sushi_2 from "../assets/sushi_3.jpg";
import salmon from "../assets/fresh_salmon.jpg";

const pillars = [
  {
    num: "01",
    icon: Leaf,
    title: "Ingredientes Frescos",
    desc: "Selecionados diariamente, importados do Japão duas vezes por semana.",
    img: salmon,
  },
  {
    num: "03",
    icon: ShieldCheck,
    title: "Higiene & Cuidado",
    desc: "Rigor em cada etapa do preparo, da cozinha à embalagem.",
    img: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=600&q=80",
  },
  {
    num: "02",
    icon: SlidersHorizontal,
    title: "Pedido Personalizado",
    desc: "Monte seu combinado do seu jeito, sem abrir mão da qualidade.",
    img: sushi_2,
  },
  {
    num: "04",
    icon: Zap,
    title: "Entrega Rápida",
    desc: "Fresquinho até você, no menor tempo possível.",
    img: sushi,
  },
];

export default function Pillars() {
  return (
    <section className="py-24 px-6" style={{ backgroundColor: "#f4f4f5" }}>
      {/* Header */}
      <div className="max-w-5xl mx-auto mb-16 text-center">
        <FadeUp>
          <p
            className="font-condensed font-semibold text-[0.7rem] tracking-[0.2em] mb-3"
            style={{ color: "var(--color-brand-mid)" }}
          >
            Nossos Pilares
          </p>
          <h2
            className="font-display font-black leading-none"
            style={{
              color: "var(--color-dark)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              letterSpacing: "-0.01em",
            }}
          >
            Por que nos escolher?
          </h2>
          <img
            src={ink_stroke}
            alt=""
            aria-hidden="true"
            className="w-42 opacity-90 mt-4 mx-auto"
          />
        </FadeUp>
      </div>

      {/* Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
        {pillars.map(({ num, icon: Icon, title, desc, img }, i) => (
          <FadeUp key={num} delay={i * 0.12}>
            <div className="group flex flex-col items-center text-center">
              {/* Image */}
              <div className="relative overflow-hidden rounded-xl w-full aspect-square mb-5 transition-transform duration-500 group-hover:scale-[1.02]">
                <img
                  src={img}
                  alt={title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Title + icon */}
              <div className="flex items-center justify-center gap-2 mb-2">
                <Icon
                  size={18}
                  strokeWidth={2}
                  style={{ color: "var(--color-accent)", flexShrink: 0 }}
                />
                <h3
                  className="font-display font-black"
                  style={{
                    color: "var(--color-dark)",
                    fontSize: "clamp(0.95rem, 2vw, 1.05rem)",
                    letterSpacing: "-0.01em",
                    lineHeight: 1.2,
                  }}
                >
                  {title}
                </h3>
              </div>

              <p
                className="font-body italic leading-relaxed"
                style={{
                  color: "var(--color-sage)",
                  fontSize: "0.82rem",
                }}
              >
                {desc}
              </p>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
