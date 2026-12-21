import { createRenderer } from './renderer'

export function mountScene(canvas) {
  const renderer = createRenderer(canvas)
  if (!renderer) return null

  let pitch = 0
  let yaw = 0
  let elapsed = 0
  let drag = null
  let paused = true
  let visible = false
  let frame = 0
  let previous = 0
  let changed = true

  function render(now) {
    frame = 0
    if (!visible || document.hidden) return
    const moving = !paused && !drag
    if (changed || (moving && now - previous >= 32)) {
      if (previous && moving) elapsed += Math.min(now - previous, 100) / 1000
      previous = now
      changed = false
      renderer.draw(pitch, yaw, elapsed)
    }
    if (moving) frame = requestAnimationFrame(render)
  }

  // Multiple pointer events can arrive before one paint.
  function invalidate() {
    changed = true
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(render)
  }

  function resize() {
    const resolution = Math.min(1100, Math.round(canvas.clientWidth * Math.max(1.6, window.devicePixelRatio)))
    canvas.width = canvas.height = Math.max(1, resolution)
    invalidate()
  }

  function reset() {
    pitch = yaw = elapsed = previous = 0
    invalidate()
  }

  function onKey(event) {
    const step = Math.PI / 12
    switch (event.key) {
      case 'ArrowUp': pitch -= step; break
      case 'ArrowDown': pitch += step; break
      case 'ArrowRight': yaw -= step; break
      case 'ArrowLeft': yaw += step; break
      case 'Home': reset(); break
      default: return
    }
    event.preventDefault()
    invalidate()
  }

  function start(event) {
    if (event.button !== 0 || !event.isPrimary || drag) return
    canvas.setPointerCapture(event.pointerId)
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, pitch, yaw }
  }

  function move(event) {
    if (drag?.id !== event.pointerId) return
    const sensitivity = 5 / canvas.clientWidth
    yaw = drag.yaw - (event.clientX - drag.x) * sensitivity
    pitch = drag.pitch + (event.clientY - drag.y) * sensitivity
    invalidate()
  }

  function release(event) {
    if (event.pointerId !== drag?.id) return
    drag = null
    resume()
  }

  function resume() {
    previous = 0
    invalidate()
  }

  const size = new ResizeObserver(resize)
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    resume()
  })
  const listeners = new AbortController()
  const options = { signal: listeners.signal }
  canvas.addEventListener('pointerdown', start, options)
  canvas.addEventListener('pointermove', move, options)
  canvas.addEventListener('lostpointercapture', release, options)
  canvas.addEventListener('keydown', onKey, options)
  document.addEventListener('visibilitychange', resume, options)
  size.observe(canvas)
  intersection.observe(canvas)
  return {
    reset,
    setPaused(value) {
      paused = value
      resume()
    },
    destroy() {
      listeners.abort()
      intersection.disconnect()
      size.disconnect()
      cancelAnimationFrame(frame)
      renderer.destroy()
    },
  }
}
