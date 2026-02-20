import { motion } from 'framer-motion'
import { ArrowRight, MessageSquare, PenTool, Wrench } from 'lucide-react'
import './Process.css'

const steps = [
  {
    icon: MessageSquare,
    title: 'Free Consultation',
    description: 'Our experts assess your home or business energy needs, location, and budget to design a solar plan tailored just for you.',
    tags: ['Expert Guidance', 'Energy Audit'],
    variant: 'light',
  },
  {
    icon: PenTool,
    title: 'Custom Design',
    description: 'We create a smart solar system layout that maximizes efficiency and blends seamlessly with your property.',
    tags: ['Smart Layout', 'High Efficiency'],
    variant: 'dark',
  },
  {
    icon: Wrench,
    title: 'Professional Installation',
    description: 'Certified technicians install your system with precision, ensuring top-quality performance.',
    tags: ['Hassle-Free Setup'],
    variant: 'light',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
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

export default function Process() {
  return (
    <section id="services" className="process">
      <div className="container">
        <div className="process__header">
          <motion.h2
            className="process__title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Simple Process.
            <br />
            Maximum Efficiency.
          </motion.h2>
          <motion.div
            className="process__intro"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p>
              We make switching to solar easy with a clear, hassle-free process
              designed to save you time, money, and energy.
            </p>
            <a href="#impact" className="process__scroll-link">
              Keep Scrolling to Explore
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="process__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {steps.map((step) => (
            <motion.div
              key={step.title}
              className={`process-card process-card--${step.variant}`}
              variants={itemVariants}
            >
              <div className="process-card__header">
                <div className="process-card__icon">
                  <step.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="process-card__title">{step.title}</h3>
              </div>
              <p className="process-card__description">{step.description}</p>
              <div className="process-card__tags">
                {step.tags.map((tag) => (
                  <span key={tag} className="process-card__tag">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
