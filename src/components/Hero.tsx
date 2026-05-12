import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ChevronDown, ArrowRight } from "lucide-react";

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
          background: `radial-gradient(circle at center, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.38) 45%, rgba(0,0,0,0.92) 100%), linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7))`,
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
      <div className="relative z-20 text-center px-6 flex flex-col items-center">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-condensed text-[0.8rem] font-medium tracking-[0.15em] uppercase text-white/60 mb-6"
        >
          Sushi &amp; Yakisoba&nbsp;·&nbsp;Abaetetuba, PA
        </motion.p>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-display uppercase font-normal tracking-wide leading-none text-white text-[clamp(3rem,8vw,8rem)]"
        >
          Murazaki
        </motion.h1>

        {/* Subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-condensed font-semibold tracking-[0.12em] mt-2 text-accent text-[clamp(1rem,2.5vw,1.8rem)]"
        >
          Sushi Premium
        </motion.h2>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="h-px w-48 my-8"
          style={{
            background:
              "linear-gradient(to right, transparent, var(--color-accent), transparent)",
          }}
        />

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="flex gap-4 flex-wrap justify-center"
        >
          <a
            href="#menu"
            className="font-condensed font-semibold text-[0.85rem] tracking-[0.08em] uppercase inline-flex items-center gap-2 bg-accent hover:bg-brand-mid text-white rounded-full px-9 py-3 transition-colors duration-200"
          >
            Ver Cardápio <ArrowRight size={14} />
          </a>
          <a
            href="#about"
            className="font-condensed font-medium text-[0.85rem] tracking-[0.08em] uppercase border border-sage text-white/60 hover:border-accent hover:text-accent-lt rounded-full px-9 py-3 transition-colors duration-200"
          >
            Nossa História
          </a>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-10 flex flex-col items-center gap-2 z-20 text-sage-lt"
      >
        <span className="font-condensed text-[0.65rem] tracking-[0.2em]">
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
