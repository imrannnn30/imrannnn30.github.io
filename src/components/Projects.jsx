import { useEffect, useRef } from 'react'
import { useLang } from '../traduction'

// Les champs language-agnostic vivent ici (titre, tags, lien).
// La catégorie et la description sont dans traduction.jsx → t.projectsInfo[n].
const projects = [
  {
    n: "01",
    title: "JOB AGGREGATOR",
    tags: ["NEXT.JS", "EXPRESS", "POSTGRESQL", "FASTAPI", "DOCKER"],
    href: "https://github.com/imran-nogueira/job-aggregator",
  },
  {
    n: "02",
    title: "ALFRED",
    tags: ["PYTHON", "LLAMA 3", "TELEGRAM", "DISCORD"],
    href: "https://github.com/imran-nogueira/chatbot-alfred_le_majordome",
  },
  {
    n: "03",
    title: "NEXTBUY",
    tags: ["PYTHON", "SCIKIT-LEARN", "STREAMLIT", "ML"],
    href: "https://github.com/imran-nogueira/nextbuy-ecommerce-ml",
  },
  {
    n: "04",
    title: "NEXT LEVEL",
    tags: ["NEXT.JS", "TYPESCRIPT", "MONGODB", "TAILWIND"],
    href: "https://github.com/imran-nogueira/socialmedia-nextlevel_mvp",
  },
  {
    n: "05",
    title: "E-TODO",
    tags: ["REACT", "NODE.JS", "MYSQL", "JWT", "DOCKER"],
    href: "https://github.com/imran-nogueira/etodo-fullstack",
  },
  {
    n: "06",
    title: "JUICE SHOP CTF",
    tags: ["OWASP", "BURP SUITE", "PENTESTING"],
    href: "https://github.com/imran-nogueira/cybersecurity-juice_shop",
  },
]

export default function Projects() {
  const { t } = useLang()
  const prevRef = useRef(null)
  const prevCatRef = useRef(null)
  const prevTitleRef = useRef(null)
  const prevDescRef = useRef(null)

  useEffect(() => {
    const prev = prevRef.current
    const prevCat = prevCatRef.current
    const prevTitle = prevTitleRef.current
    const prevDesc = prevDescRef.current

    const rows = document.querySelectorAll('.proj-row')
    rows.forEach((row) => {
      const enter = () => {
        prevCat.textContent = row.dataset.category || ''
        prevTitle.textContent = row.dataset.title || ''
        prevDesc.textContent = row.dataset.desc || ''
        prev.style.opacity = 1
      }
      const move = (e) => {
        prev.style.left = e.clientX + 24 + 'px'
        prev.style.top = e.clientY - 90 + 'px'
      }
      const leave = () => {
        prev.style.opacity = 0
      }
      row.addEventListener('mouseenter', enter)
      row.addEventListener('mousemove', move)
      row.addEventListener('mouseleave', leave)
    })
  }, [])

  return (
    <>
      {/* Hover preview — editorial card */}
      <div
        ref={prevRef}
        className="pointer-events-none fixed z-[400] h-[200px] w-[320px] opacity-0 transition-opacity duration-200"
      >
        <div
          className="relative h-full w-full overflow-hidden border border-white/15 p-5"
          style={{
            background: 'rgba(10, 10, 12, 0.92)',
            backdropFilter: 'blur(8px)',
          }}
        >
          {/* Subtle dot grid bg */}
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)',
              backgroundSize: '12px 12px',
            }}
          />

          <div className="relative flex h-full flex-col">
            {/* Category eyebrow */}
            <p
              ref={prevCatRef}
              className="flex items-center gap-2 text-[.52rem] uppercase tracking-[.32em] text-dim before:block before:h-px before:w-3 before:bg-dim"
            />

            {/* Title */}
            <p
              ref={prevTitleRef}
              className="mt-2 font-bebas text-[1.85rem] leading-[1.05] tracking-tight text-white"
            />

            {/* Description */}
            <p
              ref={prevDescRef}
              className="mt-3 line-clamp-3 text-[.74rem] leading-[1.55] font-light text-dim"
            />

            {/* CTA hint */}
            <span className="absolute bottom-0 right-0 font-mono text-[.55rem] uppercase tracking-[.32em] text-dim/70">
              ↗ {t.openRepo}
            </span>
          </div>
        </div>
      </div>

      <section id="projects" className="relative px-6 py-24 sm:px-10 md:px-16 md:py-32">
        <div className="rv">
          <div className="mb-6 flex items-center gap-4 text-[.6rem] uppercase tracking-[.3em] text-dim before:block before:h-px before:w-5 before:bg-dim">
            {t.selectedWork}
          </div>
          <h2 className="font-bebas text-[clamp(3rem,7vw,5.5rem)] leading-none tracking-wide">
            {t.projectsTitle}
          </h2>
        </div>

        <div className="rv d1 mt-16 border-t border-border">
          {projects.map((p) => (
            <a
              key={p.n}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="proj-row group relative grid cursor-none grid-cols-[40px_1fr_auto] items-center gap-3 overflow-hidden border-b border-border py-6 no-underline transition-[padding-left] duration-400 ease-[cubic-bezier(.16,1,.3,1)] hover:pl-3 md:grid-cols-[56px_1fr_auto_auto] md:gap-6 md:py-7 md:hover:pl-6"
              data-category={t.projectsInfo[p.n]?.category || ""}
              data-title={p.title}
              data-desc={t.projectsInfo[p.n]?.desc || ""}
            >
              <span className="absolute bottom-0 left-0 h-px w-0 bg-white transition-[width] duration-500 group-hover:w-full" />
              <span className="font-bebas text-[.78rem] text-white/[.18] transition-colors duration-300 group-hover:text-white">
                {p.n}
              </span>
              <span className="font-bebas text-[clamp(1.6rem,3.5vw,3rem)] leading-none text-white transition-[letter-spacing] duration-400 group-hover:tracking-[.04em]">
                {p.title}
              </span>
              <div className="hidden flex-wrap justify-end gap-1.5 md:flex">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/10 px-2.5 py-0.5 text-[.58rem] uppercase tracking-[.1em] text-white/30 transition-all duration-300 group-hover:border-white/25 group-hover:text-dim"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="min-w-[24px] text-right text-[1.2rem] text-white/[.18] transition-all duration-300 group-hover:translate-x-[5px] group-hover:-translate-y-0.5 group-hover:text-white">
                ↗
              </span>
            </a>
          ))}
        </div>
      </section>
    </>
  )
}
