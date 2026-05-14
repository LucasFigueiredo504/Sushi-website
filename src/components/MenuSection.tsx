import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import FadeUp from "./FadeUp";
import ink_stroke from "../assets/black_ink.svg";
import sakura from "../assets/sakura.svg";
import sushi from "../assets/sushi_1.webp";
import sushi_2 from "../assets/sushi_4.jpg";
import sushi_3 from "../assets/sushi_8.jpg";
import sushi_4 from "../assets/sushi_6.jpg";

const menuItems = [
  {
    name: "Dragon Roll",
    desc: "Shrimp tempura, avocado, cucumber topped with fresh salmon & tobiko",
    price: "R$ 68",
    img: sushi,
  },
  {
    name: "Spicy Tuna Gunkan",
    desc: "Marinated bluefin tuna, sriracha aioli, crispy shallots",
    price: "R$ 54",
    img: sushi_2,
  },
  {
    name: "Veggie Tempura Maki",
    desc: "Sweet potato, shiitake, asparagus in light tempura batter",
    img: sushi_3,
  },
  {
    name: "Omakase Nigiri (8 pcs)",
    desc: "Chef's daily selection of premium fish on hand-pressed shari rice",
    price: "R$ 110",
    img: sushi_4,
  },
  {
    name: "Veggie Tempura Maki",
    desc: "Sweet potato, shiitake, asparagus in light tempura batter",
    img: sushi_3,
  },
  {
    name: "Spicy Tuna Gunkan",
    desc: "Marinated bluefin tuna, sriracha aioli, crispy shallots",
    price: "R$ 54",
    img: sushi_2,
  },
];

const ArrowBtn = ({
  onClick,
  label,
  children,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) => (
  <button
    onClick={onClick}
    aria-label={label}
    className="w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 hover:bg-accent hover:text-white hover:border-accent flex-shrink-0"
    style={{
      borderColor: "var(--color-accent)",
      color: "var(--color-accent)",
    }}
  >
    {children}
  </button>
);

export default function MenuSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    slidesToScroll: 1,
    containScroll: "trimSnaps",
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section id="menu" className="relative py-28 bg-zinc-100 overflow-hidden">
      {/* Sakura top left */}
      <img
        src={sakura}
        alt=""
        aria-hidden="true"
        className="absolute top-0 left-0 pointer-events-none select-none w-[clamp(10rem,50vw,32rem)] opacity-30"
      />

      {/* Header */}
      <div className="text-center mb-16 px-6">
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

      {/* Carousel */}
      <FadeUp delay={0.1}>
        <div className="max-w-7xl mx-auto">
          <div className="relative flex items-center gap-4 px-4 md:px-10">
            {/* Left arrow */}
            <div className="hidden md:flex">
              <ArrowBtn onClick={scrollPrev} label="Anterior">
                <ChevronLeft size={18} />
              </ArrowBtn>
            </div>

            {/* Embla */}
            <div ref={emblaRef} className="overflow-hidden min-w-0 flex-1">
              <div className="flex">
                {menuItems.map((item, i) => (
                  <div
                    key={i}
                    className="
                      flex-none
                      w-[72vw]
                      sm:w-[44vw]
                      md:w-56
                      lg:w-64
                      pl-2
                      pr-2
                    "
                  >
                    <div className="group flex flex-col items-center text-center">
                      {/* Image */}
                      <div
                        className="relative overflow-hidden w-full aspect-[4/5] mb-5"
                        style={{
                          borderRadius: "28px",
                        }}
                      >
                        <img
                          src={item.img}
                          alt={item.name}
                          className="
                            w-full
                            h-full
                            object-cover
                            transition-transform
                            duration-700
                            group-hover:scale-105
                          "
                        />
                      </div>

                      <h3
                        className="font-display font-black mb-1 text-base"
                        style={{
                          color: "var(--color-dark)",
                          letterSpacing: "-0.01em",
                          lineHeight: 1.2,
                        }}
                      >
                        {item.name}
                      </h3>

                      <p
                        className="font-body italic leading-relaxed text-[0.82rem]"
                        style={{ color: "var(--color-sage)" }}
                      >
                        {item.desc}
                      </p>

                      {item.price && (
                        <p
                          className="font-condensed font-semibold mt-2 text-[0.85rem] tracking-wide"
                          style={{ color: "var(--color-accent)" }}
                        >
                          {item.price}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right arrow */}
            <div className="hidden md:flex">
              <ArrowBtn onClick={scrollNext} label="Próximo">
                <ChevronRight size={18} />
              </ArrowBtn>
            </div>
          </div>

          {/* Mobile arrows */}
          <div className="flex md:hidden justify-center gap-3 mt-10">
            <ArrowBtn onClick={scrollPrev} label="Anterior">
              <ChevronLeft size={18} />
            </ArrowBtn>

            <ArrowBtn onClick={scrollNext} label="Próximo">
              <ChevronRight size={18} />
            </ArrowBtn>
          </div>
        </div>
      </FadeUp>

      {/* CTA */}
      <FadeUp delay={0.4}>
        <div className="flex justify-center mt-14 px-6">
          <a
            href="https://drive.google.com/file/d/13Hh4AYg0m_TCMPergZZMf9_btFw4rojF/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            className="
              font-condensed
              text-accent
              font-semibold
              text-[0.85rem]
              tracking-[0.1em]
              uppercase
              inline-flex
              items-center
              gap-2
              border
              transition-all
              duration-200
              hover:bg-accent
              hover:text-white
              hover:border-accent
            "
            style={{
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
