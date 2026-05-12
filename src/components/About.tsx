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
        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(12rem, 25vw, 22rem)",
          color: "var(--color-brand-dark)",
          opacity: 0.07,
          lineHeight: 1,
        }}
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
              className="w-full object-cover"
              style={{
                aspectRatio: "3/4",
                filter: "grayscale(20%) contrast(1.05)",
                borderRadius: "var(--radius-lg)",
              }}
            />

            {/* Floating stat card */}
            <div
              className="absolute -bottom-6 -right-6 p-6 flex flex-col items-center"
              style={{
                background: "var(--color-brand-dark)",
                border: "1px solid var(--color-accent)",
                borderRadius: "var(--radius-lg)",
                minWidth: "130px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  color: "var(--color-accent-lt)",
                  fontSize: "2.8rem",
                  lineHeight: 1,
                }}
              >
                10+
              </span>

              <span
                style={{
                  fontFamily: "var(--font-condensed)",
                  fontWeight: 500,
                  color: "var(--color-sage-lt)",
                  fontSize: "0.72rem",
                  letterSpacing: "0.08em",
                  marginTop: "4px",
                  textAlign: "center",
                }}
              >
                Anos de experiência
              </span>
            </div>
          </div>
        </FadeUp>

        {/* Right: text */}
        <FadeUp delay={0.15}>
          <p
            style={{
              fontFamily: "var(--font-condensed)",
              fontWeight: 600,
              color: "var(--color-brand-mid)",
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              marginBottom: "1rem",
            }}
          >
            Nossa História
          </p>

          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              color: "var(--color-dark)",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              letterSpacing: "0.01em",
              lineHeight: 1.1,
              marginBottom: "0.5rem",
            }}
          >
            A Arte da
            <br />
            <span style={{ color: "var(--color-accent)" }}>Culinária</span>
            <br />
            Japonesa
          </h2>

          <img
            src={ink_stroke}
            alt=""
            aria-hidden="true"
            className="w-32 mb-7 opacity-90"
          />

          <p
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--color-gray-500)",
              fontSize: "1.05rem",
              lineHeight: 1.8,
              fontStyle: "italic",
              marginBottom: "1.2rem",
            }}
          >
            Fundado em 2008 pelo chef Hiroshi Tanaka, o Murazaki nasceu de uma
            única paixão: trazer a precisão do sushi estilo Edo ao Brasil, sem
            abrir mão da qualidade.
          </p>

          <p
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--color-gray-500)",
              fontSize: "0.98rem",
              lineHeight: 1.8,
            }}
          >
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
