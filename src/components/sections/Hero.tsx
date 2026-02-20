import { motion } from 'framer-motion'
import { ArrowRight, TrendingUp } from 'lucide-react'
import './Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero">
      {/* Background Image */}
      <div className="hero__background">
        <img
          src="/images/hero-bg.jpg"
          alt="Wind turbines in a green field"
          className="hero__background-image"
        />
        <div className="hero__overlay" />
      </div>

      {/* Content */}
      <div className="hero__content">
        <div className="container">
          {/* Badge */}
          <motion.div
            className="hero__badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <TrendingUp size={16} />
            <span>Utility prices have steadily increased</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="hero__title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Energy Saving
            <br />
            <span className="hero__title-accent">Renewable Solar</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            className="hero__description"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            We have become a preferred partner to leading biofuel refineries, major oil
            companies, blenders, retailers, and other commodity companies.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <button className="hero__cta">
              Get a Free Quote
              <ArrowRight size={18} />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Large Brand Text */}
      <motion.div
        className="hero__brand"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <span>Windore</span>
      </motion.div>
    </section>
  )
}
