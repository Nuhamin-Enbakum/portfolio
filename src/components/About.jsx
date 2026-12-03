const tech = ['Flutter', 'Dart', 'Node.js', 'Express', 'PostgreSQL', 'React']

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title"><span>01.</span> About Me</h2>
        <div className="about-grid">
          <div>
            <p>
              I'm a Software Engineering student at Bahir Dar Institute of
              Technology who builds mobile apps with Flutter and Dart. I built a
              Flutter expense tracker during my summer internship and a
              full-stack QR menu platform called Katelo.
            </p>
            <p>
              I'm looking for internship opportunities where I can keep growing
              as a mobile developer.
            </p>
            <p>Technologies I work with:</p>
            <ul className="tech-list">
              {tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          
        </div>
      </div>
    </section>
  )
}

export default About