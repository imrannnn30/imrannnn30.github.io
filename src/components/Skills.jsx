import { useEffect, useRef } from "react";
import { useLang } from "../traduction";

const skills = [
  "PYTHON",
  "JAVASCRIPT",
  "TYPESCRIPT",
  "TAILWIND CSS",
  "REACT / NEXT.JS",
  "N8N / AUTOMATION",
  "AI / LLM APIS",
  "UI / UX DESIGN",
  "FIGMA",
];

export default function Skills() {
  const trackRef = useRef(null);
  const { t } = useLang();

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const items = track.children;
    const halfLen = items.length / 2;
    let oneSetWidth = 0;
    for (let i = 0; i < halfLen; i++) {
      oneSetWidth += items[i].offsetWidth;
      if (i < halfLen - 1) oneSetWidth += 64;
    }
    const total = oneSetWidth + 64;

    let pos = 0;
    let dragging = false;
    let dragStartX = 0;
    let dragStartPos = 0;
    let velocity = 0;
    let lastX = 0;
    let lastTime = 0;
    let raf;

    function wrap() {
      if (pos < -total) pos += total;
      if (pos > 0) pos -= total;
    }

    const autoSpeed = -0.5; // px per frame, negative = scroll left

    function tick() {
      if (!dragging && Math.abs(velocity) > 0.2) {
        pos += velocity;
        velocity *= 0.95;
      } else if (!dragging) {
        velocity = 0;
        pos += autoSpeed;
      }
      wrap();
      track.style.transform = `translateX(${pos}px)`;
      raf = requestAnimationFrame(tick);
    }

    const onDown = (e) => {
      dragging = true;
      velocity = 0;
      dragStartX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
      dragStartPos = pos;
      lastX = dragStartX;
      lastTime = performance.now();
    };
    const onMove = (e) => {
      if (!dragging) return;
      e.preventDefault();
      const x = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
      const now = performance.now();
      velocity = ((x - lastX) / Math.max(1, now - lastTime)) * 16;
      lastX = x;
      lastTime = now;
      pos = dragStartPos + (x - dragStartX);
    };
    const onUp = () => {
      dragging = false;
    };

    track.addEventListener("mousedown", onDown);
    track.addEventListener("touchstart", onDown, { passive: true });
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchend", onUp);

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("mousedown", onDown);
      track.removeEventListener("touchstart", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchend", onUp);
    };
  }, []);

  // Duplicate skills for seamless loop
  const doubled = [...skills, ...skills];

  return (
    <section className="relative px-6 py-24 sm:px-10 md:px-16 md:py-32">
      <div className="rv">
        <div className="mb-6 flex items-center gap-4 text-[.6rem] uppercase tracking-[.3em] text-dim before:block before:h-px before:w-5 before:bg-dim">
          {t.techStack}
        </div>
        <h2 className="font-bebas text-[clamp(3rem,7vw,5.5rem)] leading-none tracking-wide">
          {t.skills}
        </h2>
      </div>

      <div className="mt-16 overflow-hidden">
        <div
          ref={trackRef}
          className="flex cursor-none gap-16 will-change-transform select-none active:cursor-none"
        >
          {doubled.map((skill, i) => (
            <div
              key={`${skill}-${i}`}
              className="group flex shrink-0 cursor-none flex-col gap-1"
            >
              <div
                className="whitespace-nowrap font-bebas text-[clamp(4rem,10vw,7rem)] leading-none tracking-[.04em] text-white"
                style={{
                  WebkitTextStroke: "0px transparent",
                  transition: "color .3s, -webkit-text-stroke .3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "transparent";
                  e.currentTarget.style.WebkitTextStroke = "1.5px #f2f0eb";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "";
                  e.currentTarget.style.WebkitTextStroke = "0px transparent";
                }}
              >
                {skill}
              </div>
              <div className="translate-y-[-6px] text-[.6rem] uppercase tracking-[.2em] text-dim opacity-0 transition-all duration-300 font-dm group-hover:translate-y-0 group-hover:opacity-100">
                {t.intermediate}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
