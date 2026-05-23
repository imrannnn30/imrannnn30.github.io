import { useEffect, useRef } from 'react'

/**
 * Fine barre de progression en haut de page, fixe.
 * Largeur = ratio scroll Y / hauteur totale scrollable.
 * Mise à jour via rAF pour rester smooth.
 */
export default function ScrollProgress() {
  const ref = useRef(null)

  useEffect(() => {
    const bar = ref.current
    if (!bar) return

    let raf = 0
    let ticking = false

    const update = () => {
      const scrollY = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0
      bar.style.transform = `scaleX(${ratio})`
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        raf = requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '1px',
        zIndex: 600,
        background: 'rgba(242,240,235,0.04)',
        pointerEvents: 'none',
      }}
    >
      <div
        ref={ref}
        style={{
          height: '100%',
          width: '100%',
          background: 'rgba(242,240,235,0.55)',
          transform: 'scaleX(0)',
          transformOrigin: 'left center',
          transition: 'transform 0.1s linear',
        }}
      />
    </div>
  )
}
