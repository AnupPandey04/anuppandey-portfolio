import './hero.css'
import { FiArrowDownRight, FiArrowUpRight, FiMail, FiMapPin } from 'react-icons/fi'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import profileImage from '../../assets/profile2.jpeg'
import { links } from '../../constants'
import Sculpture from './Sculpture'

export default function About() {
  return (
    <section className="hero" id="about" aria-labelledby="name">
      <div className="wrap hero-inner">
        <div className="intro">
          <p className="identity">
            <span className="portrait-photo">
              <img src={profileImage} alt="" width="1264" height="1346" />
            </span>
            <span>Hi, I’m <strong>Anup Pandey</strong></span>
          </p>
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
        <Sculpture />
      </div>
    </section>
  )
}
