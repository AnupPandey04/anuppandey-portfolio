import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'
import { navigation } from '../../constants'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('about')
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light')
  const themeLabel = light ? 'Switch to dark theme' : 'Switch to light theme'
  const header = useRef(null)
  const toggle = useRef(null)

  useLayoutEffect(() => {
    const root = document.documentElement
    // Apply text and background colors together, without the hover transitions.
    root.classList.add('changing-theme')
    root.dataset.theme = light ? 'light' : 'dark'
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--bg').trim()
    const frame = requestAnimationFrame(() => root.classList.remove('changing-theme'))
    return () => cancelAnimationFrame(frame)
  }, [light])

  function switchTheme() {
    setLight(!light)
    setOpen(false)
    try {
      localStorage.setItem('portfolio-theme', light ? 'dark' : 'light')
    } catch {
      // The toggle still works for this page when storage is unavailable.
    }
  }

  useEffect(() => {
    const sections = [...document.querySelectorAll('main section[id]')]
    function trackSection() {
      const current = sections.findLast(section => section.getBoundingClientRect().top <= 135)
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      setActive(atBottom ? 'contact' : current?.id || 'about')
    }
    trackSection()
    window.addEventListener('scroll', trackSection, { passive: true })
    window.addEventListener('resize', trackSection)
    return () => {
      window.removeEventListener('scroll', trackSection)
      window.removeEventListener('resize', trackSection)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    function dismissOutside(event) {
      if (!header.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismissOutside)
    return () => document.removeEventListener('pointerdown', dismissOutside)
  }, [open])

  return (
    <header ref={header} className="site-header"
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          toggle.current.focus()
        }
      }}
    >
      <div className="wrap header-inner">
        <a className="brand" href="#about" aria-label="AP, Anup Pandey home" onClick={() => setOpen(false)}>
          <img src={light ? '/monogram-light.svg' : '/monogram.svg'} width="53" height="36" alt="AP" />
        </a>
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open}
          aria-controls="navigation" aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav id="navigation" className={open ? 'is-open' : ''} aria-label="Main">
          {navigation.map(({ id, label }) => (
            <a key={id} href={'#' + id} aria-current={id === active ? 'location' : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" type="button" onClick={switchTheme}
            title={themeLabel} aria-label={themeLabel}>
            {light ? <FiMoon aria-hidden="true" /> : <FiSun aria-hidden="true" />}
          </button>
          <a className="contact-link" href="#contact" onClick={() => setOpen(false)}>
            Let’s talk <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  )
}
