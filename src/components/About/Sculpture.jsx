import { useEffect, useRef, useState } from 'react'
import { FiPause, FiPlay, FiRotateCcw } from 'react-icons/fi'
import { TbRotate360 } from 'react-icons/tb'
import { mountScene } from './sculpture/scene'
import still from './sculpture/knot.webp'

const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

export default function Sculpture() {
  const canvas = useRef(null)
  const scene = useRef(null)
  const [paused, setPaused] = useState(motion.matches)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    if (fallback) return
    const element = canvas.current
    const showStill = () => setFallback(true)
    const onMotionChange = event => setPaused(event.matches)
    try {
      scene.current = mountScene(element)
    } catch {
      // Some drivers expose a WebGL context but cannot compile the shaders.
      scene.current = null
    }
    if (!scene.current) showStill()
    element.addEventListener('webglcontextlost', showStill)
    motion.addEventListener('change', onMotionChange)
    return () => {
      element.removeEventListener('webglcontextlost', showStill)
      motion.removeEventListener('change', onMotionChange)
      scene.current?.destroy()
      scene.current = null
    }
  }, [fallback])

  useEffect(() => {
    scene.current?.setPaused(paused)
  }, [paused])

  return (
    <div className="sculpture">
      <div className="model">
        {fallback ? (
          <img src={still} alt="A three-dimensional knot of blue and violet filaments" />
        ) : (
          <canvas ref={canvas} tabIndex={0} role="application" aria-label="Interactive 3D knot"
            aria-describedby="rotation-help" />
        )}
      </div>
      {!fallback && (
        <div className="model-controls">
          <span id="rotation-help">
            <TbRotate360 aria-hidden="true" /> Drag to rotate
            <span className="sr-only"> or use arrow keys. Press Home to reset.</span>
          </span>
          <button type="button" aria-label={paused ? 'Play animation' : 'Pause animation'}
            title={paused ? 'Play animation' : 'Pause animation'} onClick={() => setPaused(!paused)}>
            {paused ? <FiPlay /> : <FiPause />}
          </button>
          <button type="button" aria-label="Reset rotation" title="Reset rotation"
            onClick={() => scene.current?.reset()}><FiRotateCcw /></button>
        </div>
      )}
    </div>
  )
}
