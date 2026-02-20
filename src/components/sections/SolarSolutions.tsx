import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import './SolarSolutions.css'

const solutions = [
  {
    title: 'Residential Solar Systems',
    description: 'Power your home with clean energy, cut electricity bills, and enjoy long-term savings with our solar panels.',
    cta: 'Explore Now',
  },
  {
    title: 'Commercial Solar Panels',
    description: 'Reduce business costs, boost sustainability, and make your company future-ready with efficient solar solutions.',
    cta: 'Explore Now',
  },
  {
    title: 'Solar Battery Storage',
    description: 'Store extra energy for use anytime, ensuring backup during outages and greater energy independence.',
    cta: 'Explore Now',
  },
  {
    title: 'Maintenance and Support',
    description: 'Keep your system performing at its best with regular monitoring, servicing, and expert assistance.',
    cta: 'Explore Now',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
}

export default function SolarSolutions() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="solutions" className="solar-solutions">
      {/* Background */}
      <div className="solar-solutions__background">
        <img
          src="/images/solutions-bg.jpg"
          alt="Wind turbines at sunset"
          className="solar-solutions__background-image"
        />
        <div className="solar-solutions__overlay" />
      </div>

      {/* Content */}
      <div className="solar-solutions__content">
        <div className="container">
          <motion.div
            className="solar-solutions__header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="solar-solutions__title">Our Solar Solutions</h2>
            <p className="solar-solutions__subtitle">
              There are many significant benefits to installing residential
              solar panels on your home's roof.
            </p>
          </motion.div>

          <motion.div
            ref={ref}
            className="solar-solutions__grid"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            {solutions.map((solution) => (
              <motion.div
                key={solution.title}
                className="solution-card"
                variants={itemVariants}
              >
                <div className="solution-card__content">
                  <h3 className="solution-card__title">{solution.title}</h3>
                  <p className="solution-card__description">
                    {solution.description}
                  </p>
                </div>
                <button className="solution-card__cta">
                  {solution.cta}
                  <ArrowRight size={16} />
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
