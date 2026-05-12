import { ArrowRight } from "lucide-react";
import FadeUp from "./FadeUp";
import ink_stroke from "../assets/orange_ink.svg";

const variants = [
  {
    label: "Classic",
    price: "R$ 48",
    desc: "Pork, cabbage, shiitake",
    img: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80",
  },
  {
    label: "Seafood",
    price: "R$ 68",
    desc: "Shrimp, squid & scallop",
    img: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=400&q=80",
  },
  {
    label: "Vegetable",
    price: "R$ 42",
    desc: "Seasonal vegetables & tofu",
    img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80",
  },
];

export default function YakisobaSection() {
  return (
    <section id="yakisoba" className="relative overflow-hidden bg-black">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 min-h-[600px]">
        {/* Image panel */}
        <div className="relative overflow-hidden min-h-72">
          <img
            src="https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=900&q=80"
            alt="Yakisoba"
            className="absolute inset-0 w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>

        {/* Text panel */}
        <div className="flex flex-col justify-center px-10 md:px-16 py-20">
          <FadeUp>
            <p
              style={{
                fontFamily: "var(--font-condensed)",
                fontWeight: 600,
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
              }}
              className="text-accent uppercase mb-4"
            >
              Yakihouse
            </p>

            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                letterSpacing: "0.01em",
                lineHeight: 1.0,
                fontSize: "clamp(2.5rem, 5vw, 3.8rem)",
              }}
              className="text-white mb-4"
            >
              Yakisoba
              <br />
              <span className="text-accent-lt">Premium</span>
            </h2>

            {/* Ink stroke divider */}
            <img
              src={ink_stroke}
              alt=""
              aria-hidden="true"
              className="w-32 mb-7 opacity-90"
            />

            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "1.05rem",
                lineHeight: 1.75,
                fontStyle: "italic",
              }}
              className="text-gray-300 mb-4"
            >
              Macarrão de trigo frito em ferro quente, com pernil braseado,
              repolho napa, shiitake e nosso molho tare de 48 horas.
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.98rem",
                lineHeight: 1.7,
              }}
              className="text-gray-300 mb-8"
            >
              Disponível em três versões: Classic, Frutos do Mar (camarão, lula
              & vieira) e Vegetariano. Todos finalizados com aonori, benishoga e
              kewpie.
            </p>

            {/* Variant image cards */}
            <div className="flex gap-3 mb-8">
              {variants.map((v) => (
                <div
                  key={v.label}
                  className="group relative overflow-hidden flex-1 cursor-pointer border border-brand-dark hover:border-accent transition-colors duration-200"
                  style={{ borderRadius: "var(--radius-md)" }}
                >
                  <div
                    className="relative h-24 overflow-hidden"
                    style={{
                      borderRadius: "var(--radius-md) var(--radius-md) 0 0",
                    }}
                  >
                    <img
                      src={v.img}
                      alt={v.label}
                      className="w-full h-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-mid to-transparent" />
                  </div>
                  <div
                    className="p-3 flex flex-col gap-1 bg-dark-mid"
                    style={{
                      borderRadius: "0 0 var(--radius-md) var(--radius-md)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-condensed)",
                        fontWeight: 600,
                        fontSize: "0.78rem",
                        letterSpacing: "0.04em",
                      }}
                      className="text-white"
                    >
                      {v.label}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 700,
                        fontSize: "0.92rem",
                      }}
                      className="text-accent-lt"
                    >
                      {v.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#"
              style={{
                fontFamily: "var(--font-condensed)",
                fontWeight: 600,
                fontSize: "0.82rem",
                letterSpacing: "0.08em",
                borderRadius: "var(--radius-pill)",
              }}
              className="inline-flex items-center gap-2 bg-accent hover:bg-brand-mid text-white uppercase px-10 py-3.5 w-fit transition-colors duration-200"
            >
              Faça seu pedido <ArrowRight size={13} />
            </a>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
