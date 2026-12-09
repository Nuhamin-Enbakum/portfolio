function Hero() {
  const downloadCv = async () => {
    try {
      const res = await fetch('/Nuhamin-Enbakum-CV.pdf')
      if (!res.ok) throw new Error('CV not found')
      const blob = new Blob([await res.blob()], { type: 'application/pdf' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'Nuhamin-Enbakum-CV.pdf'
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
    } catch {
      window.open('/Nuhamin-Enbakum-CV.pdf', '_blank')
    }
  }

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
          <button type="button" onClick={downloadCv} className="btn btn-ghost">
            Download CV
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero