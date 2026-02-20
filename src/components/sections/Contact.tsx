import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, Zap } from 'lucide-react'
import './Contact.css'

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      message: '',
    })
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="contact">
      <div className="container">
        <div className="contact__grid">
          {/* Left Column - Info */}
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="contact__label">Contact us</span>
            <h2 className="contact__title">
              Let's Build a
              <br />
              Brighter Future
              <br />
              Together
            </h2>

            <div className="contact__details">
              <div className="contact__section">
                <h3 className="contact__section-title">Contact Information</h3>
                <div className="contact__item">
                  <span className="contact__item-label">Address:</span>
                  <span className="contact__item-value">
                    123 Windore Solar Avenue,
                    <br />
                    Dhaka, Bangladesh
                  </span>
                </div>
                <div className="contact__item">
                  <span className="contact__item-label">Phone:</span>
                  <span className="contact__item-value">+880 123 456 789</span>
                </div>
                <div className="contact__item">
                  <span className="contact__item-label">Email:</span>
                  <span className="contact__item-value">info@windore.com</span>
                </div>
              </div>

              <div className="contact__section">
                <h3 className="contact__section-title">Quick links</h3>
                <nav className="contact__links">
                  <a href="#home" className="contact__link">Home</a>
                  <a href="#about" className="contact__link">About</a>
                  <a href="#services" className="contact__link">How it Works</a>
                  <a href="#solutions" className="contact__link">Services</a>
                </nav>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            className="contact__form-wrapper"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__form-row">
                <div className="contact__form-group">
                  <label htmlFor="firstName" className="contact__form-label">
                    First name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="contact__form-input"
                    required
                  />
                </div>
                <div className="contact__form-group">
                  <label htmlFor="lastName" className="contact__form-label">
                    Last name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="contact__form-input"
                    required
                  />
                </div>
              </div>

              <div className="contact__form-group">
                <label htmlFor="email" className="contact__form-label">
                  Email address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="contact__form-input"
                  required
                />
              </div>

              <div className="contact__form-group">
                <label htmlFor="phone" className="contact__form-label">
                  Phone number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="contact__form-input"
                />
              </div>

              <div className="contact__form-group">
                <label htmlFor="message" className="contact__form-label">
                  Phone number <span className="contact__form-hint">// How can we help you?</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="contact__form-textarea"
                  rows={4}
                  required
                />
              </div>

              <button type="submit" className="contact__form-submit">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>

        {/* Footer Bottom */}
        <div className="contact__footer">
          <div className="contact__footer-left">
            <div className="contact__logo">
              <div className="contact__logo-icon">
                <Zap size={20} />
              </div>
              <span className="contact__logo-text">Windore</span>
            </div>
            <p className="contact__copyright">
              © 2025 Windore Solar. All Rights Reserved.
            </p>
          </div>

          <nav className="contact__footer-links">
            <a href="#" className="contact__footer-link">Terms & conditions</a>
            <a href="#" className="contact__footer-link">Privacy Policy</a>
          </nav>

          <button
            className="contact__scroll-top"
            onClick={scrollToTop}
            aria-label="Scroll to top"
          >
            <span>Let's go top</span>
            <div className="contact__scroll-top-icon">
              <ArrowUp size={16} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  )
}
