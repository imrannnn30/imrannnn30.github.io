import { useEffect, useRef } from 'react'

/**
 * Custom cursor + magnetic effect on CTAs.
 *
 * Le dot suit la souris en lerp smooth. Quand il s'approche d'un élément
 * tagué `.magnetic`, l'élément est tiré vers le curseur et le dot grossit
 * en cercle outline (style Awwwards).
 */
export default function Cursor() {
  const dotRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    if (!dot) return

    let mouseX = 0
    let mouseY = 0
    let dotX = 0
    let dotY = 0
    let inMagnet = false
    let pulled = new Set()

    const ATTRACT_RADIUS = 90 // px de marge autour du bbox pour activer la magnet
    const PULL_STRENGTH = 0.3 // 0..1 — combien l'élément est tiré

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const onOver = (e) => {
      // Hide dot if hovering native clickable (links, buttons) but NOT magnetic
      let node = e.target
      let isMagnet = false
      let isClickable = false
      while (node && node !== document.body) {
        if (node.classList && node.classList.contains('magnetic')) {
          isMagnet = true
          break
        }
        if (
          node.matches &&
          node.matches('a,button,.proj-row,.btn-outline,.soc')
        ) {
          isClickable = true
        }
        node = node.parentElement
      }
      dot.style.opacity = isClickable && !isMagnet ? '0' : '1'
    }

    const tick = () => {
      // Smooth dot follow
      dotX += (mouseX - dotX) * 0.45
      dotY += (mouseY - dotY) * 0.45
      dot.style.left = dotX + 'px'
      dot.style.top = dotY + 'px'

      // Check magnets
      const magnets = document.querySelectorAll('.magnetic')
      let nearMagnet = false
      const stillPulled = new Set()

      magnets.forEach((el) => {
        const rect = el.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const dx = mouseX - cx
        const dy = mouseY - cy
        const dist = Math.hypot(dx, dy)
        const maxReach = Math.max(rect.width, rect.height) / 2 + ATTRACT_RADIUS

        if (dist < maxReach) {
          nearMagnet = true
          stillPulled.add(el)
          // Pull strength fades with distance for natural feel
          const falloff = 1 - dist / maxReach
          const k = PULL_STRENGTH * falloff
          el.style.transform = `translate(${dx * k}px, ${dy * k}px)`
        }
      })

      // Reset elements that were pulled but aren't anymore
      pulled.forEach((el) => {
        if (!stillPulled.has(el)) {
          el.style.transform = ''
        }
      })
      pulled = stillPulled

      // Toggle magnet visual state on dot
      if (nearMagnet !== inMagnet) {
        inMagnet = nearMagnet
        dot.classList.toggle('is-magnet', inMagnet)
      }

      raf = requestAnimationFrame(tick)
    }

    let raf = requestAnimationFrame(tick)
    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      // Reset pulled elements
      pulled.forEach((el) => {
        el.style.transform = ''
      })
    }
  }, [])

  return <div id="dot" ref={dotRef} />
}
