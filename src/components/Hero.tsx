import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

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
      className="relative min-h-screen flex flex-col overflow-hidden bg-black"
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
      <div className="relative z-20 flex flex-col min-h-screen px-4 sm:px-10 pt-[6vh] pb-[8vh]">
        {/* Desktop: Murazaki top-left + line */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="hidden sm:block mt-10"
        >
          <h1
            className="uppercase font-display w-full"
            style={{
              fontSize: "clamp(3.5rem, 16vw, 14rem)",
              letterSpacing: "-0.01em",
              lineHeight: 1,
              fontWeight: 500,
              color: "#ff7a00",
            }}
          >
            Murazaki
          </h1>

          {/* Desktop line — faded both sides with center glow */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0.5 }}
            className="relative h-px w-1/2 mt-2 overflow-hidden mx-auto"
            aria-hidden="true"
          >
            {/* Base gradient line */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, transparent 0%, #ff7a00 18%, #ffaa44 50%, #ff7a00 82%, transparent 100%)",
              }}
            />
            {/* Center glow */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 40% 100% at 50% 50%, rgba(255,180,80,0.55) 0%, transparent 100%)",
              }}
            />
          </motion.div>
        </motion.div>

        {/* Middle — always centered */}
        <div className="flex-1 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col items-center text-center w-full"
          >
            {/* Murazaki — mobile only, centered above Sushi */}
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="uppercase font-display block sm:hidden mb-1 text-center w-full"
              style={{
                fontSize: "clamp(2rem, 13vw, 4.5rem)",
                letterSpacing: "-0.01em",
                lineHeight: 1,
                fontWeight: 500,
                color: "#ff7a00",
              }}
            >
              Murazaki
            </motion.span>

            {/* Mobile line — faded both sides, expands from center */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{
                duration: 0.9,
                delay: 0.75,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="block sm:hidden relative w-1/2 mb-4 h-px overflow-hidden mx-auto"
              style={{ originX: 0.5 }}
              aria-hidden="true"
            >
              {/* Base gradient line */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to right, transparent 0%, #ff7a00 22%, #ffaa44 50%, #ff7a00 78%, transparent 100%)",
                }}
              />
              {/* Center glow */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 35% 100% at 50% 50%, rgba(255,180,80,0.5) 0%, transparent 100%)",
                }}
              />
            </motion.div>

            <span
              className="text-accent italic uppercase"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 400,
                fontSize: "clamp(2.5rem, 7vw, 8rem)",
                letterSpacing: "0.06em",
                lineHeight: 1,
              }}
            >
              Sushi
            </span>
            <span
              className="uppercase"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 300,
                fontSize: "clamp(0.8rem, 3vw, 1.6rem)",
                letterSpacing: "0.5em",
                color: "rgba(232,224,208,0.65)",
                marginTop: "0.2em",
              }}
            >
              Premium
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
