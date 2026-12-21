import { useRef, useState } from 'react'
import { FiArrowUpRight, FiChevronDown, FiChevronUp, FiExternalLink } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'
import { links, projects } from '../../constants'
import DetailDialog from '../DetailDialog'

const featuredCount = 3

function Tags({ tags }) {
  return <ul className="tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
}

function ProjectLinks({ project }) {
  return (
    <div className="project-links">
      <a href={links.github + '/' + project.repo} target="_blank" rel="noopener noreferrer"
        aria-label={'Code for ' + project.title + ' on GitHub'}>
        <FaGithub aria-hidden="true" /> Code
      </a>
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noopener noreferrer"
          aria-label={'Live demo of ' + project.title}>
          <FiExternalLink aria-hidden="true" /> Live demo
        </a>
      )}
    </div>
  )
}

export default function Work() {
  const [selected, setSelected] = useState(null)
  const [expanded, setExpanded] = useState(false)
  const section = useRef(null)
  const toggle = useRef(null)
  const more = useRef(null)

  function toggleProjects() {
    setExpanded(!expanded)
    // Wait for React to reveal the rows before moving focus to the new content.
    requestAnimationFrame(() => {
      const focusTarget = expanded ? toggle.current : more.current
      focusTarget.focus({ preventScroll: true })
      const destination = expanded ? section.current : more.current
      destination.scrollIntoView()
    })
  }

  return (
    <section ref={section} className="wrap block-section" id="work" aria-labelledby="projects-title">
      <div className="section-head">
        <h2 id="projects-title">Featured projects</h2>
        <button type="button" ref={toggle} className="text-button" aria-expanded={expanded} aria-controls="more-projects"
          onClick={toggleProjects}>
          {expanded ? 'Show featured only' : 'View all ' + projects.length + ' projects'}
          {expanded ? <FiChevronUp aria-hidden="true" /> : <FiChevronDown aria-hidden="true" />}
        </button>
      </div>
      <div className="cards">
        {projects.slice(0, featuredCount).map(project => (
          <article className="project" key={project.repo}>
            <div className="cover"><img src={project.image} alt="" width="640" height="340" /></div>
            <div className="project-copy">
              <h3>
                <button type="button" className="project-opener" onClick={() => setSelected(project)}
                  aria-haspopup="dialog">{project.title} <FiArrowUpRight aria-hidden="true" /></button>
              </h3>
              <p>{project.summary}</p>
              <Tags tags={project.tags.slice(0, 3)} />
              <ProjectLinks project={project} />
            </div>
          </article>
        ))}
      </div>
      <div id="more-projects" hidden={!expanded}>
        <h3 tabIndex={-1} ref={more}>More projects</h3>
        {projects.slice(featuredCount).map(project => (
          <article key={project.repo} className="project-row">
            <div>
              <h3>
                <button type="button" className="project-opener" onClick={() => setSelected(project)}
                  aria-haspopup="dialog">{project.title} <FiArrowUpRight aria-hidden="true" /></button>
              </h3>
              <p>{project.summary}</p>
            </div>
            <ProjectLinks project={project} />
          </article>
        ))}
        <button className="text-button" type="button" onClick={toggleProjects}>
          Show featured only <FiChevronUp aria-hidden="true" />
        </button>
      </div>
      {selected && (
        <DetailDialog title={selected.title} onDismiss={() => setSelected(null)}>
          <img className="detail-image" src={selected.image} alt="" />
          <p>{selected.summary}</p>
          <p>{selected.detail}</p>
          <Tags tags={selected.tags} />
          <ProjectLinks project={selected} />
        </DetailDialog>
      )}
    </section>
  )
}
