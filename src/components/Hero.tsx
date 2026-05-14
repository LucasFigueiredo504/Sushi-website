import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import logo from "../assets/logo_text.png";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black"
    >
      {/* Background */}
      <motion.div
        style={{
          y: bgY,
          scale: bgScale,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=1920&auto=format&fit=crop')",
        }}
        className="absolute inset-0 z-0 bg-cover bg-center"
      />

      {/* Vignette */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0.93) 100%), linear-gradient(to right, rgba(0,0,0,0.15), rgba(0,0,0,0.72))`,
        }}
      />

      {/* Grain */}
      <div
        className="absolute inset-0 pointer-events-none z-10 opacity-20"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.06'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Content */}
      <div className="relative z-20 px-6 sm:px-10 flex flex-col items-center w-full">
        {/* Logo + subtitle */}
        <div className="flex flex-col items-center">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <img
              src={logo}
              alt="Murazaki"
              className="w-[clamp(13rem,26vw,32rem)] h-auto select-none"
            />
          </motion.div>

          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-full text-center font-condensed text-[0.75rem] font-medium tracking-[0.18em] uppercase text-white/50 mt-2 mb-10"
          >
            Sushi &amp; Yakisoba&nbsp;·&nbsp;Abaetetuba, PA
          </motion.p>
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0 }}
          className="flex flex-row items-center gap-3 sm:gap-4"
        >
          {/* Primary — Fazer Pedido */}
          <a
            href="#menu"
            className="font-condensed font-semibold text-[0.82rem] tracking-[0.08em] rounded-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-brand-mid text-white uppercase px-8 py-3.5 transition-colors duration-200 whitespace-nowrap"
          >
            Fazer pedido <ArrowRight size={13} />
          </a>

          {/* Secondary — Sobre Nós */}
          <a
            href="#about"
            className="font-condensed font-semibold text-[0.82rem] tracking-[0.08em] rounded-full inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white/70 text-white/80 hover:text-white uppercase px-8 py-3.5 transition-colors duration-200 whitespace-nowrap"
          >
            Sobre nós
          </a>
        </motion.div>
      </div>
    </section>
  );
}
