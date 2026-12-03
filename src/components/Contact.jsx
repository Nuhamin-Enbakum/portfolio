import { useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'

const EMAIL = 'nuham1941@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/nuhamin-enbakum-79785736b/'
const GITHUB = 'https://github.com/Nuhamin-Enbakum'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const body = `${form.message}\n\n${form.name} (${form.email})`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <section id="contact" className="section">
      <div className="container contact">
        <h2 className="section-title"><span>04.</span> Get In Touch</h2>
        <p className="contact-text">
          I'm open to internship opportunities. If you have a question or an
          opportunity, send me a message and I'll get back to you.
        </p>

        <form className="form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input name="name" placeholder="Name" value={form.name} onChange={update} required />
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={update} required />
          </div>
          <input name="subject" placeholder="Subject" value={form.subject} onChange={update} required />
          <textarea name="message" placeholder="Message" rows="6" value={form.message} onChange={update} required />
          <button type="submit" className="btn btn-primary">Send Message</button>
        </form>

        <ul className="social">
          <li><a href={`mailto:${EMAIL}`} aria-label="Email"><MdEmail /></a></li>
          <li><a href={GITHUB} aria-label="GitHub"><FaGithub /></a></li>
          <li><a href={LINKEDIN} aria-label="LinkedIn"><FaLinkedin /></a></li>
        </ul>
      </div>
    </section>
  )
}

export default Contact