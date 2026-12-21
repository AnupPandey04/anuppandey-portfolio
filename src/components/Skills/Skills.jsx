import { FiCode, FiLayout, FiServer, FiDatabase, FiCloud, FiBarChart2 } from 'react-icons/fi'

const groups = [
  { title: 'Languages', icon: FiCode, tools: 'C++, C, Java, Python, JavaScript, TypeScript, SQL' },
  { title: 'Frontend', icon: FiLayout, tools: 'React, Redux, HTML, CSS, Tailwind CSS, Bootstrap, Vite' },
  { title: 'Backend', icon: FiServer, tools: 'Node.js, Express, Flask, REST APIs, Passport.js, EJS' },
  { title: 'Databases & queues', icon: FiDatabase, tools: 'MongoDB, MySQL, Mongoose, Redis, BullMQ, Drizzle' },
  { title: 'Machine learning & data', icon: FiBarChart2, tools: 'Pandas, NumPy, scikit-learn, XGBoost, Gemini, Power BI, Streamlit' },
  { title: 'Cloud & DevOps', icon: FiCloud, tools: 'AWS, Docker, Jenkins, Terraform, Prometheus, Grafana, Git' },
]

export default function Skills() {
  return (
    <section className="wrap block-section" id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title">Technical skills</h2>
      <div className="skills-grid">
        {groups.map((group) => (
          <div key={group.title}>
            <h3><group.icon aria-hidden="true" />{group.title}</h3>
            <p>{group.tools}</p>
          </div>
        ))}
      </div>
      <dl className="achievements" aria-label="Coding achievements">
        <div><dt>1,000+</dt><dd>Problems solved across LeetCode, GeeksforGeeks and HackerRank</dd></div>
        <div><dt>200 days</dt><dd>LeetCode coding badge</dd></div>
        <div><dt>5 stars</dt><dd>HackerRank ratings in C++, Python and Java</dd></div>
      </dl>
    </section>
  )
}
