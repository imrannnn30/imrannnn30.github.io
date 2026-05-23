/**
 * Jeton de blackjack premium — version détaillée.
 *
 * Anatomie (de l'extérieur vers l'intérieur) :
 *   1. Disque cream solide qui sert de "rim" tactile
 *   2. 8 encoches longues + 8 encoches courtes alternées coupant le rim
 *      (effet 16-edges classique des jetons de casino)
 *   3. Inlay sombre central (le "face" du jeton)
 *   4. Anneau cream extérieur fin (cadre principal)
 *   5. Anneau cream intérieur très fin avec 12 ticks (style cadran)
 *   6. Ornement spade au-dessus du monogramme
 *   7. Monogramme "IN" en Bebas, gros et centré
 *   8. Micro "·21·" en serif tout en bas (clin d'œil blackjack)
 *
 * Tout est rendu en deux couleurs : cream (#f2f0eb) et dark (#0d0d10),
 * cohérent avec la palette du site.
 */
const LONG_NOTCH_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315]
const SHORT_NOTCH_ANGLES = [
  22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5,
]
const TICK_COUNT = 12

// Pré-calcule les positions des 12 ticks autour de l'anneau intérieur
const TICKS = Array.from({ length: TICK_COUNT }, (_, i) => {
  const a = ((i * 360) / TICK_COUNT - 90) * (Math.PI / 180)
  const r1 = 30
  const r2 = 32.5
  return {
    x1: 50 + Math.cos(a) * r1,
    y1: 50 + Math.sin(a) * r1,
    x2: 50 + Math.cos(a) * r2,
    y2: 50 + Math.sin(a) * r2,
  }
})

export default function BlackjackChip({
  className = "h-[52px] w-[52px]",
  text = "IN",
  title,
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title || `${text} chip`}
    >
      {title && <title>{title}</title>}

      {/* 1. Disque cream solide (le rim) */}
      <circle cx="50" cy="50" r="48" fill="#f2f0eb" />

      {/* 2. Encoches longues coupant le rim */}
      <g fill="#0d0d10">
        {LONG_NOTCH_ANGLES.map((a) => (
          <rect
            key={`L${a}`}
            x="45.5"
            y="-0.5"
            width="9"
            height="6"
            rx="0.6"
            transform={`rotate(${a} 50 50)`}
          />
        ))}
        {/* Encoches courtes entre les longues */}
        {SHORT_NOTCH_ANGLES.map((a) => (
          <rect
            key={`S${a}`}
            x="47.8"
            y="-0.5"
            width="4.4"
            height="3"
            rx="0.4"
            transform={`rotate(${a} 50 50)`}
          />
        ))}
      </g>

      {/* 3. Inlay sombre — le face du jeton */}
      <circle cx="50" cy="50" r="40" fill="#0d0d10" />

      {/* 4. Anneau extérieur fin (cadre principal) */}
      <circle
        cx="50"
        cy="50"
        r="36"
        fill="none"
        stroke="#f2f0eb"
        strokeWidth="0.7"
      />

      {/* 5. Anneau intérieur très fin + 12 ticks */}
      <circle
        cx="50"
        cy="50"
        r="32.5"
        fill="none"
        stroke="#f2f0eb"
        strokeWidth="0.35"
        opacity="0.6"
      />
      <g stroke="#f2f0eb" strokeWidth="0.45" opacity="0.55">
        {TICKS.map((t, i) => (
          <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} />
        ))}
      </g>

      {/* 6. Ornement spade au-dessus du monogramme */}
      <text
        x="50"
        y="34"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="8.5"
        fill="#f2f0eb"
        opacity="0.7"
      >
        ♠
      </text>

      {/* 7. Monogramme central "IN" */}
      <text
        x="50"
        y="60"
        textAnchor="middle"
        fontFamily="'Bebas Neue', Impact, 'Arial Narrow', sans-serif"
        fontSize="22"
        fontWeight="500"
        fill="#f2f0eb"
        style={{ letterSpacing: "1.8px" }}
      >
        {text}
      </text>

      {/* 8. Micro "·21·" en serif tout en bas */}
      <text
        x="50"
        y="74"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="6.5"
        fill="#f2f0eb"
        opacity="0.5"
        style={{ letterSpacing: "2px" }}
      >
        · 21 ·
      </text>
    </svg>
  )
}
