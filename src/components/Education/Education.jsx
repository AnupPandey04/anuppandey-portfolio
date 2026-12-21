import { education } from '../../constants'

export default function Education() {
  return (
    <section id="education" className="block-section" aria-labelledby="education-title">
      <h2 id="education-title">Education</h2>
      <div>
        {education.map(item => (
          <article key={item.degree} className="entry">
            <img src={item.img} width="48" height="48" loading="lazy" alt="" />
            <div>
              <span className="date">{item.date}</span>
              <h3>{item.degree}</h3>
              <p className="institution">{item.school} · {item.grade}</p>
              {item.desc && <p>{item.desc}</p>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
