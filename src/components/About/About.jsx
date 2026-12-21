import { FiArrowDown, FiFileText, FiMail, FiMapPin } from 'react-icons/fi'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { SiDocker, SiNodedotjs, SiReact } from 'react-icons/si'
import profileImage from '../../assets/profile2.jpeg'
import python from '../../assets/tech_logo/python.png'
import { links } from '../../constants'

function Portrait() {
  return (
    <div className="portrait">
      <div className="orbit outer" aria-hidden="true" />
      <div className="orbit inner" aria-hidden="true" />
      <div className="portrait-photo">
        <img src={profileImage} alt="Anup Pandey" width="1264" height="1346" fetchPriority="high" />
      </div>
      <span className="satellite react" aria-hidden="true"><SiReact /></span>
      <span className="satellite python" aria-hidden="true"><img src={python} alt="" /></span>
      <span className="satellite node" aria-hidden="true"><SiNodedotjs /></span>
      <span className="satellite docker" aria-hidden="true"><SiDocker /></span>
    </div>
  )
}

export default function About() {
  return (
    <section className="hero" id="about" aria-labelledby="name">
      <div className="wrap hero-inner">
        <div className="intro">
          <p className="eyebrow">Hello, I’m</p>
          <h1 id="name">Anup Pandey<span>.</span></h1>
          <p className="role">Full-Stack Developer</p>
          <p className="bio">
            I’m a final-year computer science student at Lovely Professional University.
            I build web apps, train machine learning models and automate cloud deployments.
          </p>
          <div className="actions">
            <a className="btn primary" href="#work">View projects <FiArrowDown aria-hidden="true" /></a>
            <a className="btn" href={links.resume} target="_blank" rel="noopener noreferrer">
              <FiFileText aria-hidden="true" /> View résumé
            </a>
          </div>
          <div className="socials">
            <a href={links.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
            <a href={links.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
            <a href={'mailto:' + links.email} aria-label="Email Anup"><FiMail /></a>
            <span><FiMapPin aria-hidden="true" /> India</span>
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  )
}
