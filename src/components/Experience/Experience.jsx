import { experiences } from '../../constants'

export default function Experience() {
  return (
    <section id="experience" className="block-section" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <div>
        {experiences.map(item => (
          <article key={item.company} className="entry">
            <img src={item.img} width="48" height="48" loading="lazy" alt="" />
            <div>
              <span className="date">{item.date}</span>
              <h3>{item.role}</h3>
              <p className="institution">{item.company}</p>
              <p>{item.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
