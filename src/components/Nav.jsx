import { useEffect, useState } from "react";
import { useLang } from "../traduction";
import BlackjackChip from "./BlackjackChip";

export default function Nav() {
  const [border, setBorder] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, t, toggle } = useLang();

  useEffect(() => {
    const onScroll = () => setBorder(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloque le scroll quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navItems = [
    { label: t.about, href: "#about" },
    { label: t.projects, href: "#projects" },
    { label: t.contact, href: "#contact" },
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-500 flex items-center justify-between px-6 py-5 sm:px-10 md:px-16 md:py-7 transition-[border-bottom] duration-400"
        style={{
          borderBottom: border ? "1px solid rgba(242,240,235,.07)" : "none",
        }}
      >
        <BlackjackChip
          className="h-[44px] w-[44px] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:rotate-[20deg] md:h-[52px] md:w-[52px]"
          text="IN"
          title="Imran Nogueira"
        />

        {/* Desktop nav */}
        <div className="hidden items-center gap-12 mix-blend-difference md:flex">
          <button
            onClick={toggle}
            className="cursor-pointer border border-white/[.15] rounded px-2 py-0.5 text-[.62rem] uppercase tracking-[.15em] text-white/50 transition-all duration-300 hover:text-white hover:border-white/40 bg-transparent"
          >
            {lang === "en" ? "FR" : "EN"}
          </button>
          <div
            className="h-1.5 w-1.5 rounded-full bg-green shadow-[0_0_8px_var(--color-green)]"
            style={{ animation: "blink 2s ease-in-out infinite" }}
          />
          <ul className="flex list-none gap-12">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group relative text-[.68rem] uppercase tracking-[.2em] text-white opacity-70 transition-opacity duration-300 no-underline hover:opacity-100"
                >
                  {item.label}
                  <span className="absolute -bottom-[3px] left-0 h-px w-0 bg-white transition-[width] duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile : lang toggle + green dot + hamburger */}
        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={toggle}
            className="cursor-pointer border border-white/[.15] rounded px-2 py-0.5 text-[.6rem] uppercase tracking-[.15em] text-white/60 transition-all duration-300 hover:text-white hover:border-white/40 bg-transparent"
            aria-label="Toggle language"
          >
            {lang === "en" ? "FR" : "EN"}
          </button>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="relative h-8 w-8 cursor-pointer bg-transparent border-0 p-0"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span
              className="absolute left-1 right-1 h-px bg-white transition-all duration-300"
              style={{
                top: menuOpen ? "50%" : "35%",
                transform: menuOpen ? "rotate(45deg)" : "none",
              }}
            />
            <span
              className="absolute left-1 right-1 h-px bg-white transition-all duration-300"
              style={{
                top: "50%",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="absolute left-1 right-1 h-px bg-white transition-all duration-300"
              style={{
                top: menuOpen ? "50%" : "65%",
                transform: menuOpen ? "rotate(-45deg)" : "none",
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className="fixed inset-0 z-[450] md:hidden"
        style={{
          background: "rgba(6, 6, 6, 0.97)",
          backdropFilter: "blur(10px)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          transition: "opacity 0.35s cubic-bezier(.16,1,.3,1)",
        }}
        aria-hidden={!menuOpen}
      >
        <div className="flex h-full flex-col px-6 pt-28 pb-12">
          {/* Eyebrow */}
          <p className="flex items-center gap-3 text-[.55rem] uppercase tracking-[.3em] text-dim before:block before:h-px before:w-5 before:bg-dim">
            Menu
          </p>

          {/* Nav links */}
          <ul className="mt-12 flex flex-col gap-8">
            {navItems.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-baseline gap-4 font-bebas text-[clamp(2.5rem,9vw,4rem)] leading-none tracking-wide text-white no-underline"
                  style={{
                    transition: `opacity 0.6s cubic-bezier(.16,1,.3,1) ${
                      0.1 + i * 0.08
                    }s, transform 0.6s cubic-bezier(.16,1,.3,1) ${
                      0.1 + i * 0.08
                    }s`,
                    opacity: menuOpen ? 1 : 0,
                    transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                  }}
                >
                  <span className="font-mono text-[.55rem] tracking-[.2em] text-dim">
                    0{i + 1}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Bottom status */}
          <div className="mt-auto flex items-center gap-3">
            <div
              className="h-1.5 w-1.5 rounded-full bg-green shadow-[0_0_8px_var(--color-green)]"
              style={{ animation: "blink 2s ease-in-out infinite" }}
            />
            <span className="text-[.55rem] uppercase tracking-[.3em] text-dim">
              {t.openTo}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
