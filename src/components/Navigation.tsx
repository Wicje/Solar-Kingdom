import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap } from 'lucide-react'
import './Navigation.css'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Product', href: '#solutions' },
  { label: 'Services', href: '#services' },
  { label: 'Benefits', href: '#benefits' },
]

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <motion.nav
        className={`navigation ${isScrolled ? 'navigation--scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="navigation__container">
          {/* Logo */}
          <a href="#home" className="navigation__logo" onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }}>
            <div className="navigation__logo-icon">
              <Zap size={24} />
            </div>
            <span className="navigation__logo-text">Windore</span>
          </a>

          {/* Desktop Navigation */}
          <ul className="navigation__links">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="navigation__link"
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Buttons */}
          <div className="navigation__actions">
            <button className="navigation__btn navigation__btn--secondary">
              Contact us
            </button>
            <button className="navigation__btn navigation__btn--primary">
              Registration
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="navigation__mobile-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            <ul className="mobile-menu__links">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="mobile-menu__link"
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mobile-menu__actions">
              <button className="navigation__btn navigation__btn--secondary">
                Contact us
              </button>
              <button className="navigation__btn navigation__btn--primary">
                Registration
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
