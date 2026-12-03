import { FiSmartphone, FiServer, FiMonitor } from 'react-icons/fi'

const skills = [
  {
    icon: <FiSmartphone />,
    title: 'Mobile Apps',
    text: 'Building mobile apps with Flutter and Dart, like my expense tracker with full CRUD and custom categories.',
  },
  {
    icon: <FiServer />,
    title: 'Backend Development',
    text: 'Building APIs with Node.js and Express, PostgreSQL databases, and JWT authentication, as in Katelo and LyriLearn.',
  },
  {
    icon: <FiMonitor />,
    title: 'Frontend Development',
    text: 'Building web interfaces with React and Vite, including the dashboards and public pages of my full-stack projects.',
  },
]

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title"><span>02.</span> What I Do</h2>
        <div className="card-grid">
          {skills.map((s) => (
            <div className="card" key={s.title}>
              <div className="card-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills