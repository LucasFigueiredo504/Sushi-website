import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import logo from "../assets/logo_text.png";
import { contacts } from "../lib/consts";

const NAV_LINKS = ["Menu", "Yakihouse", "Sobre"] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const fn = () => {
      const current = window.scrollY;
      setScrolled(current > 60);
      if (current < lastScrollY.current) {
        setVisible(true);
      } else if (current > 80) {
        setVisible(false);
        setMenuOpen(false);
      }
      lastScrollY.current = current;
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <motion.nav
        initial={false}
        animate={{ y: visible ? 0 : "-120%", opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-14 py-4 transition-colors duration-300"
        style={{
          background:
            scrolled || menuOpen
              ? "color-mix(in srgb, var(--color-black) 92%, transparent)"
              : "transparent",
          backdropFilter: scrolled || menuOpen ? "blur(12px)" : "none",
          borderBottom:
            scrolled || menuOpen
              ? "1px solid color-mix(in srgb, var(--color-brand-dark) 60%, transparent)"
              : "1px solid transparent",
        }}
      >
        {/* LOGO */}
        <motion.a
          href="#"
          className="flex items-center"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <img
            src={logo}
            alt="Murazaki"
            className="w-16 h-16 md:w-14 md:h-14 object-contain"
          />
        </motion.a>

        {/* DESKTOP NAV */}
        <ul className="hidden md:flex gap-10 list-none m-0 p-0 items-center">
          {NAV_LINKS.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.2 + i * 0.08,
                ease: "easeOut",
              }}
            >
              <a
                href={`#${item.toLowerCase()}`}
                style={{
                  fontFamily: "var(--font-condensed)",
                  fontSize: "0.82rem",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                }}
                className="uppercase text-white/60 hover:text-accent transition-colors duration-200"
              >
                {item}
              </a>
            </motion.li>
          ))}

          {/* CTA button */}
          <motion.li
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 + NAV_LINKS.length * 0.08 }}
          >
            <a
              href={`https://wa.me/${contacts.wpp}`}
              style={{
                fontFamily: "var(--font-condensed)",
                fontSize: "0.82rem",
                fontWeight: 600,
                letterSpacing: "0.04em",
                borderRadius: "var(--radius-pill)",
              }}
              className="uppercase text-white bg-accent hover:bg-brand-mid px-6 py-2 transition-colors duration-200"
            >
              Faça seu pedido
            </a>
          </motion.li>
        </ul>

        {/* MOBILE BUTTON */}
        <motion.button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden flex items-center justify-center w-9 h-9 text-white/70 hover:text-accent transition-colors"
          aria-label="Menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </motion.button>
      </motion.nav>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="md:hidden fixed z-40 left-0 right-0 overflow-hidden mt-8"
            style={{
              top: 65,
              background:
                "color-mix(in srgb, var(--color-black) 96%, transparent)",
              backdropFilter: "blur(16px)",
              borderBottom: "1px solid var(--color-brand-dark)",
              borderRadius: "0 0 var(--radius-lg) var(--radius-lg)",
            }}
          >
            {NAV_LINKS.map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: i * 0.06 }}
                style={{
                  fontFamily: "var(--font-condensed)",
                  fontSize: "0.88rem",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  borderBottom:
                    i < NAV_LINKS.length - 1
                      ? "1px solid color-mix(in srgb, var(--color-brand-dark) 50%, transparent)"
                      : "none",
                }}
                className="uppercase block py-5 px-8 text-white/70 hover:text-accent hover:bg-white/5 transition-colors"
              >
                {item}
              </motion.a>
            ))}
            <div className="px-8 py-6">
              <a
                href={`https://wa.me/${contacts.wpp}`}
                target="_blank"
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: "var(--font-condensed)",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  borderRadius: "var(--radius-pill)",
                }}
                className="uppercase text-white bg-accent hover:bg-brand-mid px-6 py-3 w-full flex justify-center transition-colors duration-200"
              >
                Faça seu pedido
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
