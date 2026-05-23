import { useLang } from "../traduction";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="flex flex-wrap items-center justify-between border-t border-border px-6 py-8 sm:px-10 md:px-16 md:py-10">
      <span className="text-[.62rem] tracking-[.08em] text-white/20">
        © 2026 Imran Nogueira
      </span>
      <div className="flex items-center gap-2">
        <div
          className="h-[5px] w-[5px] rounded-full bg-green shadow-[0_0_6px_var(--color-green)]"
          style={{ animation: "blink 2s ease-in-out infinite" }}
        />
        <span className="text-[.62rem] tracking-[.08em] text-white/20">
          {t.openTo}
        </span>
      </div>
      <span className="text-[.62rem] tracking-[.08em] text-white/20">
        {t.builtWith}
      </span>
    </footer>
  );
}
