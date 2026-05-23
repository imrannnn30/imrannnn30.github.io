import { useLang } from "../traduction";

export default function BeyondSchool() {
  const { t } = useLang();

  return (
    <section id="beyond" className="relative px-6 py-24 sm:px-10 md:px-16 md:py-32">
      <div className="rv">
        <div className="mb-6 flex items-center gap-4 text-[.6rem] uppercase tracking-[.3em] text-dim before:block before:h-px before:w-5 before:bg-dim">
          {t.beyondEyebrow}
        </div>
        <h2 className="font-bebas text-[clamp(3rem,7vw,5.5rem)] leading-none tracking-wide">
          {t.beyondTitle}
        </h2>
        <p className="mt-8 max-w-[640px] text-[1rem] leading-[1.8] font-light text-dim">
          {t.beyondIntro}
        </p>
      </div>

      <div className="rv d1 mt-16 border-t border-border">
        {t.beyond.map((item) => {
          const isLink = Boolean(item.href);
          const Wrapper = isLink ? "a" : "article";
          const wrapperProps = isLink
            ? {
                href: item.href,
                target: "_blank",
                rel: "noopener noreferrer",
              }
            : {};

          return (
            <Wrapper
              key={item.n}
              {...wrapperProps}
              className={`group grid grid-cols-[56px_1fr_auto] items-start gap-8 border-b border-border py-10 no-underline transition-[padding-left] duration-400 ease-[cubic-bezier(.16,1,.3,1)] hover:pl-6 max-md:grid-cols-1 max-md:gap-3 ${
                isLink ? "cursor-none" : ""
              }`}
            >
              <span className="font-bebas text-[.78rem] text-white/[.18] transition-colors duration-300 group-hover:text-white">
                {item.n}
              </span>

              <div className="flex flex-col gap-3">
                <span className="font-mono text-[.55rem] uppercase tracking-[.3em] text-dim">
                  {item.category}
                </span>
                <h3 className="flex items-baseline gap-3 font-bebas text-[clamp(1.6rem,3.2vw,2.6rem)] leading-[1.05] tracking-wide text-white">
                  {item.title}
                  {isLink && (
                    <span className="text-[.45em] text-dim transition-all duration-300 group-hover:translate-x-[3px] group-hover:text-white">
                      ↗
                    </span>
                  )}
                </h3>
                <p className="max-w-[640px] text-[.92rem] leading-[1.85] font-light text-dim">
                  {item.desc}
                </p>
              </div>

              <span className="self-start font-mono text-[.6rem] uppercase tracking-[.25em] text-dim/70 max-md:self-end">
                {item.period}
              </span>
            </Wrapper>
          );
        })}
      </div>
    </section>
  );
}
