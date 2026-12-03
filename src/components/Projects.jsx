import projects from '../data/projects'

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title"><span>03.</span> Featured Projects</h2>
        <div className="card-grid">
          {projects.map((p) => (
            <article className="card" key={p.name}>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <ul className="tags">
                {p.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <a href={p.link} className="card-link">↗ View project</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects