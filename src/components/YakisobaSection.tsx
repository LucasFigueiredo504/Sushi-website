import { ArrowRight } from "lucide-react";
import FadeUp from "./FadeUp";
import ink_stroke from "../assets/orange_ink.svg";
import { contacts } from "../lib/consts";

type Variant = {
  label: string;
  desc: string;
  img: string;
};

type VariantCardProps = {
  variant: Variant;
  className?: string;
};

const variants: Variant[] = [
  {
    label: "Classic",
    desc: "Pork, cabbage, shiitake",
    img: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80",
  },
  {
    label: "Seafood",
    desc: "Shrimp, squid & scallop",
    img: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=400&q=80",
  },
  {
    label: "Vegetable",
    desc: "Seasonal vegetables & tofu",
    img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80",
  },
];

function VariantCard({ variant, className = "" }: VariantCardProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-[20px] cursor-pointer ${className}`}
    >
      <img
        src={variant.img}
        alt={variant.label}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

      <div className="absolute bottom-4 left-4 right-4">
        <p className="font-condensed font-semibold text-[0.65rem] tracking-[0.1em] text-white/60 uppercase mb-1">
          {variant.desc}
        </p>

        <span className="font-display font-black text-white text-[1rem] leading-none">
          {variant.label}
        </span>
      </div>
    </div>
  );
}

export default function YakisobaSection() {
  return (
    <section id="yakisoba" className="relative overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 min-h-[600px]">
        {/* LEFT: Collage panel */}
        <div className="flex items-center justify-center p-8 md:p-10">
          <div className="flex gap-3 w-full h-[480px]">
            {/* Big card */}
            <VariantCard variant={variants[0]} className="flex-[1.4] h-full" />

            {/* Two stacked cards */}
            <div className="flex-1 flex flex-col gap-3 h-full">
              <VariantCard variant={variants[1]} className="flex-1" />

              <VariantCard variant={variants[2]} className="flex-1" />
            </div>
          </div>
        </div>

        {/* RIGHT: Text panel */}
        <div className="flex flex-col justify-center px-10 md:px-16 py-20">
          <FadeUp>
            <p className="font-condensed font-semibold text-[0.75rem] tracking-[0.18em] text-accent uppercase mb-4">
              Yakihouse
            </p>

            <h2
              className="font-display font-black text-white leading-none mb-4"
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                letterSpacing: "-0.01em",
              }}
            >
              Yakisoba
              <br />
              <span className="text-accent-lt">Premium</span>
            </h2>

            <img
              src={ink_stroke}
              alt=""
              aria-hidden="true"
              className="w-28 mb-7 opacity-90"
            />

            <p className="font-body italic text-[1.05rem] leading-[1.75] text-gray-300 mb-4">
              Prove as yakisobas da nossa Yakihouse, com ingredientes frescos e
              muito sabor.
            </p>

            <p className="font-body text-[0.98rem] leading-[1.7] text-gray-300 mb-8">
              Disponível em três versões: Classic, Frutos do Mar (camarão, lula
              & vieira) e Vegetariano. Todos finalizados com aonori, benishoga e
              kewpie.
            </p>

            <a
              href={`https://wa.me/${contacts.wpp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-condensed font-semibold text-[0.82rem] tracking-[0.08em] rounded-full inline-flex items-center gap-2 bg-accent hover:bg-brand-mid text-white uppercase px-10 py-3.5 w-fit transition-colors duration-200"
            >
              Faça seu pedido <ArrowRight size={13} />
            </a>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
