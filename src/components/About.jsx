import { useLang } from "../traduction";

export default function About() {
  const { t } = useLang();

  const stats = [
    { n: t.aboutYear, l: t.aboutYearLabel },
    { n: '10+', l: t.aboutProjects },
    { n: t.aboutFields2, l: t.aboutFieldsLabel },
    { n: '💼', l: t.aboutBizLabel },
  ];

  return (
    <section id="about" className="relative px-6 py-24 sm:px-10 md:px-16 md:py-32">
      <div className="rv">
        <div className="mb-6 flex items-center gap-4 text-[.6rem] uppercase tracking-[.3em] text-dim before:block before:h-px before:w-5 before:bg-dim">
          {t.whoIAm}
        </div>
        <h2 className="font-bebas text-[clamp(3rem,7vw,5.5rem)] leading-none tracking-wide">{t.aboutTitle}</h2>
      </div>

      <div className="mt-16 grid grid-cols-[1.1fr_.9fr] gap-24 max-md:grid-cols-1 max-md:gap-12">
        <div className="rv d1">
          <p className="text-base leading-[2.2] font-light text-dim">
            {t.aboutP1}<strong className="font-medium text-white">{t.aboutEpitech}</strong>{t.aboutP2}<strong className="font-medium text-white">{t.aboutFields}</strong>{t.aboutP3}
            <br /><br />
            {t.aboutP4}<strong className="font-medium text-white">{t.aboutBusiness}</strong>{t.aboutP5}
            <br /><br />
            {t.aboutP6}<strong className="font-medium text-white">{t.aboutImpact}</strong>{t.aboutP7}
          </p>
        </div>

        <div className="rv d2 grid grid-cols-2 content-start gap-12 border-l border-border pl-16 pt-2 max-md:border-l-0 max-md:border-t max-md:pl-0 max-md:pt-12">
          {stats.map((s) => (
            <div key={s.l} className="group flex flex-col gap-1.5">
              <div className="font-bebas text-[3.2rem] leading-none text-white transition-transform duration-400 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]">
                {s.n}
              </div>
              <div className="text-[.6rem] uppercase tracking-[.18em] text-dim">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
