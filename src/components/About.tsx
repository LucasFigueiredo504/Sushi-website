import FadeUp from "./FadeUp";
import ink_stroke from "../assets/black_ink.svg";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-32 px-6 overflow-hidden bg-zinc-100"
    >
      {/* Decorative large character */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none
                   font-display text-[clamp(12rem,25vw,22rem)] text-brand-dark opacity-[0.07] leading-none"
      >
        鮨
      </div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-20 items-center relative z-10">
        {/* Left: image with floating stat */}
        <FadeUp>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=700&q=80"
              alt="Chef at work"
              className="w-full object-cover aspect-[3/4] grayscale-[20%] contrast-105 rounded-lg"
            />

            {/* Floating stat card */}
            <div
              className="absolute -bottom-6 -right-6 p-6 flex flex-col items-center
                         bg-brand-dark border border-accent rounded-lg min-w-[130px]"
            >
              <span className="font-display font-extrabold text-background text-[2.8rem] leading-none">
                10+
              </span>
              <span className="font-condensed font-medium text-background text-[0.72rem] tracking-[0.08em] mt-1 text-center">
                Anos de experiência
              </span>
            </div>
          </div>
        </FadeUp>

        {/* Right: text */}
        <FadeUp delay={0.15}>
          <p className="font-condensed font-semibold text-brand-mid text-[0.75rem] tracking-[0.2em] mb-4">
            Nossa História
          </p>

          <h2 className="font-display font-extrabold text-dark text-[clamp(2rem,4vw,3.2rem)] tracking-[0.01em] leading-[1.1] mb-2">
            A Arte da
            <br />
            <span className="text-accent">Culinária</span>
            <br />
            Japonesa
          </h2>

          <img
            src={ink_stroke}
            alt=""
            aria-hidden="true"
            className="w-32 mb-7 opacity-90"
          />

          <p className="font-body text-gray-500 text-[1.05rem] leading-[1.8] italic mb-5">
            Fundado em 2008 pelo chef Hiroshi Tanaka, o Murazaki nasceu de uma
            única paixão: trazer a precisão do sushi estilo Edo ao Brasil, sem
            abrir mão da qualidade.
          </p>

          <p className="font-body text-gray-500 text-[0.98rem] leading-[1.8]">
            Cada peixe é selecionado diariamente de fornecedores de confiança em
            São Paulo e importado do Japão duas vezes por semana. Nosso arroz é
            temperado com uma mistura de três vinagres de arroz premium, e cada
            peça é preparada com a mesma intenção dos mestres que vieram antes
            de nós.
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
