function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-inner">
        <p className="hero-hi">Hi there, I'm</p>
        <h1>Nuhamin Enbakum</h1>
        <h2>Flutter Mobile Developer</h2>
        <p className="hero-text">
          I build mobile apps with Flutter and Dart, and I'm a Software
          Engineering student at Bahir Dar Institute of Technology.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-ghost">Get In Touch →</a>
          <a
          href = "/Nuhamin-Menelik-CV.Pdf"
          download = "Nuhamin-Menelik-CV.pdf"
          className = "btn btn-ghost">
          Download cv
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero