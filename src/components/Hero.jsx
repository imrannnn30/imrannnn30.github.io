import { useLang } from "../traduction";

export default function Hero() {
  const { t } = useLang();

  return (
    <div className="relative grid min-h-screen grid-rows-[1fr_auto] overflow-hidden px-6 sm:px-10 md:px-16">
      {/* Top */}
      <div className="flex flex-col justify-end pb-4">
        <p className="mb-5 flex items-center gap-4 text-[.65rem] uppercase tracking-[.35em] text-dim before:block before:h-px before:w-7 before:bg-dim">
          {t.subtitle}
        </p>
        <h1 className="overflow-hidden font-bebas text-[clamp(3.2rem,15vw,16rem)] leading-[.87] tracking-tight">
          <span className="hero-name-line">IMRAN</span>
          <span
            className="hero-name-line"
            style={{
              WebkitTextStroke: "1.5px rgba(242,240,235,.22)",
              color: "transparent",
              paddingLeft: "clamp(2rem,5vw,6rem)",
            }}
          >
            NOGUEIRA
          </span>
          <span className="hero-name-line">{t.role}</span>
        </h1>
      </div>

      {/* Bottom */}
      <div className="mt-8 grid grid-cols-2 gap-8 border-t border-border py-10 max-md:grid-cols-1">
        <p className="max-w-[380px] self-center text-[.95rem] leading-8 font-light text-dim">
          {t.description}
        </p>
        <div className="flex flex-col items-end justify-center gap-4 max-md:items-start">
          <a
            href="#projects"
            className="btn-outline magnetic group relative overflow-hidden border border-white/[.18] px-8 py-3 text-[.7rem] uppercase tracking-[.2em] text-white no-underline transition-all duration-300"
          >
            <span className="absolute inset-0 -translate-x-[101%] bg-white transition-transform duration-300 group-hover:translate-x-0" />
            <span className="relative z-10 group-hover:text-bg">
              {t.viewWork}
            </span>
          </a>
          <a
            href="#contact"
            className="btn-outline magnetic group relative overflow-hidden border border-white/[.18] px-8 py-3 text-[.7rem] uppercase tracking-[.2em] text-white no-underline transition-all duration-300"
          >
            <span className="absolute inset-0 -translate-x-[101%] bg-white transition-transform duration-300 group-hover:translate-x-0" />
            <span className="relative z-10 group-hover:text-bg">
              {t.contact} →
            </span>
          </a>
        </div>
      </div>

      {/* Side */}
      <div className="absolute right-0 top-0 bottom-0 flex w-16 flex-col items-center justify-center gap-8 border-l border-border max-md:hidden">
        <span
          className="font-bebas text-[.7rem] tracking-[.1em] text-dim"
          style={{ writingMode: "vertical-rl" }}
        >
          01
        </span>
        <div className="flex flex-col items-center gap-2">
          <div
            className="h-12 w-px bg-gradient-to-b from-transparent to-dim"
            style={{ animation: "scrollPulse 2s ease-in-out infinite" }}
          />
          <span
            className="text-[.5rem] uppercase tracking-[.3em] text-dim"
            style={{ writingMode: "vertical-rl" }}
          >
            {t.scroll}
          </span>
        </div>
      </div>

      {/* BG number — comme à l'origine */}
      <div className="pointer-events-none absolute right-8 bottom-12 select-none font-bebas text-[clamp(4rem,15vw,14rem)] leading-none text-white/[.025] md:right-20 md:bottom-16">
        30
      </div>

      {/* Portrait — rond avec eyebrow + caption éditoriaux */}
      <div
        className="pointer-events-none absolute right-16 top-0 bottom-0 z-[2] flex items-center justify-center max-md:hidden"
        style={{ width: "calc(50% - 4rem)" }}
      >
        <div className="pointer-events-auto flex w-[clamp(280px,28vw,420px)] flex-col items-center gap-5">
          {/* Eyebrow au-dessus */}
          <div className="flex w-full items-baseline justify-between font-mono text-[.55rem] uppercase tracking-[.32em] text-dim">
            <span className="flex items-center gap-2 before:block before:h-px before:w-4 before:bg-dim">
              01 — Portrait
            </span>
            <span className="text-dim/70">Est. 30 · 06 · 06</span>
          </div>

          {/* Photo ronde */}
          <div className="aspect-square w-full overflow-hidden rounded-full border border-white/15">
            <img
              src="/imran-nogueira.jpg"
              alt="Imran Nogueira"
              className="h-full w-full object-cover object-center"
              draggable="false"
            />
          </div>

          {/* Caption en dessous */}
          <div className="flex w-full items-baseline justify-between font-mono text-[.55rem] uppercase tracking-[.3em] text-dim">
            <span className="text-white/70">Imran Nogueira</span>
            <span>Mulhouse · FR</span>
          </div>
        </div>
      </div>
    </div>
  );
}
