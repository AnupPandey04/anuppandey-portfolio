import './hero.css'
import { useEffect, useRef } from 'react'
import { FiArrowDownRight, FiArrowUpRight, FiMail, FiMapPin } from 'react-icons/fi'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import profileImage from '../../assets/profile2.jpeg'
import { links } from '../../constants'
import Gear, { BackgroundGear } from './Gear'

export default function About() {
  const portrait = useRef(null)
  const background = useRef(null)
  const drag = useRef(null)

  // Allow mouse panning over the portrait and empty hero space. Keep native touch scrolling.
  function startDrag(event) {
    if (event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('.intro')) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { id: event.pointerId, start: event.clientY + window.scrollY }
  }

  function dragPage(event) {
    if (event.pointerId === drag.current?.id) {
      window.scrollTo({ top: drag.current.start - event.clientY, behavior: 'instant' })
    }
  }

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    function draw() {
      cancelAnimationFrame(frame)
      frame = 0
      const distance = motion.matches ? 0 : Math.max(0, window.scrollY)
      const angle = distance * .16 + 'deg'
      portrait.current.style.setProperty('--turn', angle)
      background.current.style.setProperty('--turn', angle)
    }

    function onScroll() {
      if (!frame && !motion.matches) frame = requestAnimationFrame(draw)
    }

    draw()
    window.addEventListener('scroll', onScroll, { passive: true })
    motion.addEventListener('change', draw)
    return () => {
      window.removeEventListener('scroll', onScroll)
      motion.removeEventListener('change', draw)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div ref={background} className="gear-background" aria-hidden="true">
        <BackgroundGear />
        <BackgroundGear />
      </div>
      <section className="hero" id="about" aria-labelledby="name"
        onPointerDown={startDrag} onPointerMove={dragPage}
        onLostPointerCapture={() => { drag.current = null }}>
        <div className="wrap hero-inner">
          <div className="intro">
            <p className="identity">Hi, I’m <strong>Anup Pandey</strong></p>
            <h1 id="name">Full-Stack <span>Developer.</span></h1>
            <p className="bio">
              I build web apps, train machine learning models and automate cloud deployments.
              I’m a final-year computer science student at Lovely Professional University.
            </p>
            <div className="actions">
              <a className="btn primary" href="#work">View projects <FiArrowDownRight aria-hidden="true" /></a>
              <a className="btn" href={links.resume} target="_blank" rel="noopener noreferrer">
                View résumé <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <div className="socials">
              <a href={links.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
              <a href={links.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
              <a href={'mailto:' + links.email} aria-label="Email Anup"><FiMail /></a>
              <span><FiMapPin aria-hidden="true" /> India</span>
            </div>
          </div>
          <div ref={portrait} className="portrait">
            <Gear />
            <div className="portrait-photo">
              <img src={profileImage} alt="Anup Pandey" draggable={false} width="1264" height="1346" fetchPriority="high" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
