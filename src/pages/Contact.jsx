import { useRef, useState } from 'react'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Contact.css'

const contactEmail = 'localmarket17@gmail.com'
const contactPhone = '9966284758'
const whatsappNumber = `91${contactPhone}`

function Contact() {
  const formRef = useRef(null)
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  const updateForm = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }))
  }

  const sendEmail = (event) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Siva Plates enquiry from ${form.name}`)
    const body = encodeURIComponent(
      `${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`,
    )
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`
  }

  const messageText = encodeURIComponent(
    `Hello Siva Plates, I am ${form.name} (${form.email}). ${form.message}`,
  )

  const openWhatsApp = (event) => {
    if (!formRef.current?.reportValidity()) {
      event.preventDefault()
    }
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <span className="contact-eyebrow">GET IN TOUCH</span>
        <h1>We’re here to help.</h1>
        <p>
          Have a question about our plates or an order? Send us a message and
          we’ll be happy to hear from you.
        </p>
      </section>

      <section className="contact-layout">
        <div className="contact-details">
          <span className="contact-eyebrow">CONTACT DETAILS</span>
          <h2>Let’s talk</h2>
          <p className="contact-details-intro">
            Choose the way that works best for you.
          </p>

          <a className="contact-method" href={`mailto:${contactEmail}`}>
            <span className="contact-method-icon">
              <Mail size={21} aria-hidden="true" />
            </span>
            <span>
              <small>Email us</small>
              <strong>{contactEmail}</strong>
            </span>
          </a>

          <a
            className="contact-method"
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-method-icon">
              <Phone size={21} aria-hidden="true" />
            </span>
            <span>
              <small>Call or WhatsApp</small>
              <strong>+91 {contactPhone}</strong>
            </span>
          </a>

          <div className="contact-note">
            <MapPin size={19} aria-hidden="true" />
            <p>We’re an online store serving customers through our website.</p>
          </div>

          <Link className="contact-products-link" to="/products">
            Browse our products
          </Link>
        </div>

        <form className="contact-form" ref={formRef} onSubmit={sendEmail}>
          <div>
            <span className="contact-eyebrow">SEND A MESSAGE</span>
            <h2>How can we help?</h2>
            <p>Fill out the form, then choose email or WhatsApp to send it.</p>
          </div>

          <label htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={updateForm}
            placeholder="Enter your name"
            required
          />

          <label htmlFor="contact-email">Email address</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={updateForm}
            placeholder="you@example.com"
            required
          />

          <label htmlFor="contact-message">Your message</label>
          <textarea
            id="contact-message"
            name="message"
            value={form.message}
            onChange={updateForm}
            placeholder="Tell us what you need help with"
            rows="5"
            required
          />

          <div className="contact-form-actions">
            <button type="submit" className="contact-email-button">
              <Mail size={17} aria-hidden="true" />
              Send by email
            </button>
            <a
              className="contact-whatsapp-button"
              href={`https://wa.me/${whatsappNumber}?text=${messageText}`}
              target="_blank"
              rel="noreferrer"
              onClick={openWhatsApp}
            >
              <MessageCircle size={17} aria-hidden="true" />
              Send by WhatsApp
            </a>
          </div>
          <p className="contact-form-hint">
            Email opens your mail app. WhatsApp opens a chat with your message
            ready to send.
          </p>
        </form>
      </section>
    </main>
  )
}

export default Contact
