import { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'
import { navigation } from '../../constants'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('about')
  const header = useRef(null)
  const toggle = useRef(null)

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
          <span aria-hidden="true">&lt;</span>AP<span aria-hidden="true">/&gt;</span>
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
        <a className="contact-link" href="#contact" onClick={() => setOpen(false)}>
          Let’s talk <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}
