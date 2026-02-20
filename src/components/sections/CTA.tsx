import { motion } from 'framer-motion'
import './CTA.css'

export default function CTA() {
  return (
    <section className="cta">
      <div className="cta__background">
        <img
          src="/images/cta-illustration.jpg"
          alt="Renewable energy illustration"
          className="cta__background-image"
        />
      </div>
      <div className="cta__content">
        <div className="container">
          <motion.h2
            className="cta__title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Ready to Embrace
            <br />
            a Greener Future?
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <button className="cta__button">
              Explore our solar solution
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
