import { useState } from "react";
import { useLang } from "../traduction";

const EMAIL = "imran.nogueira@epitech.eu";
const WEB3FORMS_KEY = "652f3fb7-c5a3-4f70-b3a8-eace345f9689";

export default function Contact() {
  const { t } = useLang();
  // 'idle' | 'sending' | 'success' | 'error'
  const [status, setStatus] = useState("idle");

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    // Honeypot — si ce champ caché est rempli, c'est un bot, on bail silencieusement
    if (fd.get("botcheck")) return;

    setStatus("sending");

    const payload = {
      access_key: WEB3FORMS_KEY,
      subject:
        String(fd.get("subject") || "").trim() || "Nouveau message — Portfolio",
      from_name: String(fd.get("name") || "").trim(),
      replyto: String(fd.get("email") || "").trim(),
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      message: String(fd.get("message") || "").trim(),
    };

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const sending = status === "sending";

  return (
    <section id="contact" className="relative px-6 py-24 sm:px-10 md:px-16 md:py-32">
      {/* Eyebrow */}
      <div className="rv mb-10 flex items-center gap-4 text-[.6rem] uppercase tracking-[.3em] text-dim before:block before:h-px before:w-5 before:bg-dim">
        {t.contact}
      </div>

      <div className="grid grid-cols-[1.05fr_1fr] gap-20 max-md:grid-cols-1 max-md:gap-14">
        {/* Left — typo + email */}
        <div className="rv flex flex-col">
          <h2 className="font-bebas text-[clamp(2.6rem,6vw,5.4rem)] leading-[.92] tracking-wide">
            {t.letsBuild}
            <br />
            {t.somethingTogether}
          </h2>

          {/* Eyebrow + email — groupe visuel cohérent */}
          <div className="mt-12 flex flex-col gap-4">
            <span className="flex items-center gap-3 text-[.55rem] uppercase tracking-[.3em] text-dim before:block before:h-px before:w-5 before:bg-dim">
              {t.formEmail}
            </span>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-block self-start font-bebas text-[clamp(2.3rem,4.8vw,4.4rem)] leading-none tracking-tight text-white no-underline hover:underline hover:decoration-white/30 hover:underline-offset-[6px] hover:decoration-[1.5px]"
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
              {EMAIL}
            </a>
          </div>

          <p className="mt-12 max-w-[460px] text-[1.05rem] leading-[1.8] font-light text-dim">
            {t.formMessagePlaceholder}
          </p>

          {/* Status — colle en bas de la colonne via mt-auto */}
          <div className="mt-auto flex items-center gap-3 pt-12 max-md:hidden">
            <div
              className="h-[6px] w-[6px] rounded-full bg-green shadow-[0_0_8px_var(--color-green)]"
              style={{ animation: "blink 2s ease-in-out infinite" }}
            />
            <span className="text-[.55rem] uppercase tracking-[.3em] text-dim">
              {t.openTo}
            </span>
          </div>
        </div>

        {/* Right — form */}
        <form
          onSubmit={onSubmit}
          className="rv d1 flex flex-col gap-7"
          noValidate
        >
          {/* Honeypot anti-spam — invisible mais auto-rempli par les bots */}
          <input
            type="text"
            name="botcheck"
            tabIndex="-1"
            autoComplete="off"
            style={{
              position: "absolute",
              left: "-9999px",
              width: "1px",
              height: "1px",
              opacity: 0,
              pointerEvents: "none",
            }}
            aria-hidden="true"
          />

          {[
            { name: "name", label: t.formName, type: "text" },
            { name: "email", label: t.formEmail, type: "email" },
            { name: "subject", label: t.formSubject, type: "text" },
          ].map((f) => (
            <div key={f.name} className="flex flex-col gap-2.5">
              <label
                htmlFor={`contact-${f.name}`}
                className="text-[.55rem] uppercase tracking-[.3em] text-dim"
              >
                {f.label}
              </label>
              <input
                id={`contact-${f.name}`}
                name={f.name}
                type={f.type}
                required
                autoComplete="off"
                className="border-b border-white/15 bg-transparent py-2 text-[.95rem] font-light text-white outline-none transition-colors duration-300 focus:border-white/55"
              />
            </div>
          ))}

          <div className="flex flex-col gap-2.5">
            <label
              htmlFor="contact-message"
              className="text-[.55rem] uppercase tracking-[.3em] text-dim"
            >
              {t.formMessage}
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              className="resize-none border-b border-white/15 bg-transparent py-2 text-[.95rem] font-light text-white outline-none transition-colors duration-300 focus:border-white/55"
            />
          </div>

          <div className="mt-2 flex justify-end">
            <button
              type="submit"
              disabled={sending}
              className="btn-outline magnetic group relative overflow-hidden border border-white/[.18] px-8 py-3 text-[.7rem] uppercase tracking-[.2em] text-white no-underline transition-all duration-300 disabled:opacity-50"
            >
              <span className="absolute inset-0 -translate-x-[101%] bg-white transition-transform duration-300 group-hover:translate-x-0" />
              <span className="relative z-10 group-hover:text-bg">
                {sending ? t.formSending : `${t.formSend} →`}
              </span>
            </button>
          </div>

          {/* Feedback success / error */}
          {status === "success" && (
            <div
              role="status"
              className="mt-2 border-l-2 border-green pl-4 text-[.78rem] leading-6 text-white/80"
            >
              {t.formSuccess}
            </div>
          )}
          {status === "error" && (
            <div
              role="alert"
              className="mt-2 border-l-2 border-white/40 pl-4 text-[.78rem] leading-6 text-white/80"
            >
              {t.formError}
            </div>
          )}
        </form>
      </div>

      {/* Bottom row — socials + CV */}
      <div className="rv d2 mt-20 flex flex-wrap items-end justify-between gap-6 border-t border-border pt-8">
        <div className="flex gap-10">
          {[
            { name: "GitHub", href: "https://github.com/imran-nogueira" },
            {
              name: "LinkedIn",
              href: "https://www.linkedin.com/in/imran-nogueira",
            },
          ].map(({ name, href }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="soc group relative text-[.68rem] uppercase tracking-[.18em] text-dim no-underline transition-colors duration-300 hover:text-white"
            >
              {name} ↗
              <span className="absolute -bottom-[3px] left-0 h-px w-0 bg-white transition-[width] duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>
        <a
          href="/cv-imran-nogueira.pdf"
          download="CV-Imran-Nogueira.pdf"
          className="soc group relative text-[.68rem] uppercase tracking-[.18em] text-dim no-underline transition-colors duration-300 hover:text-white"
        >
          {t.downloadCv}
          <span className="absolute -bottom-[3px] left-0 h-px w-0 bg-white transition-[width] duration-300 group-hover:w-full" />
        </a>
      </div>
    </section>
  );
}
