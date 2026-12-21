import { useEffect, useRef } from 'react'
import './pointer-glow.css'

export default function PointerGlow() {
  const layer = useRef(null)

  useEffect(() => {
    const glow = layer.current
    const disabled = window.matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)')
    const points = Array.from(glow.children, element => ({ element, x: 0, y: 0 }))
    let x, y, lastMove, lastFrame
    let frame = 0

    function hide() {
      cancelAnimationFrame(frame)
      frame = 0
      glow.classList.remove('moving')
    }

    function draw(now) {
      if (disabled.matches) return hide()
      // Give successive points a little more lag, independent of refresh rate.
      const elapsed = Math.max(0, now - lastFrame)
      lastFrame = now
      points.forEach((point, index) => {
        const ease = 1 - Math.exp(-elapsed / (22 + index * 16))
        point.x += (x - point.x) * ease
        point.y += (y - point.y) * ease
        point.element.style.transform = 'translate3d(' + point.x + 'px,' + point.y + 'px,0)'
      })
      if (now - lastMove > 220) hide()
      else frame = requestAnimationFrame(draw)
    }

    function move(event) {
      if (event.pointerType !== 'mouse' || disabled.matches) return
      x = event.clientX
      y = event.clientY
      lastMove = performance.now()
      if (frame) return
      for (const point of points) {
        point.x = x
        point.y = y
      }
      glow.classList.add('moving')
      lastFrame = lastMove
      frame = requestAnimationFrame(draw)
    }

    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    return () => {
      hide()
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
    }
  }, [])

  return (
    <div className="pointer-glow" ref={layer} aria-hidden="true">
      <span className="halo" />
      <span /><span /><span /><span /><span />
    </div>
  )
}
