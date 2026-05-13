import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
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
          className="font-condensed text-[0.8rem] font-medium tracking-[0.15em] uppercase text-white/60 mb-4"
        >
          Sushi &amp; Yakisoba&nbsp;·&nbsp;Abaetetuba, PA
        </motion.p>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={logo}
            alt="Murazaki"
            className="w-[clamp(14rem,30vw,36rem)] h-auto select-none"
          />
        </motion.div>

        {/* Arrow CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="flex justify-center"
        >
          <motion.a
            href="#menu"
            aria-label="Ver cardápio"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center justify-center w-12 h-12 rounded-full border border-white/25 text-white/70 hover:border-accent hover:text-accent hover:bg-accent/10 transition-colors duration-300"
          >
            <ArrowDown size={16} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
