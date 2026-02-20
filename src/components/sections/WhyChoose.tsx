import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { DollarSign, Leaf, Battery, Home, Gift, Shield } from 'lucide-react'
import './WhyChoose.css'

const benefits = [
  {
    icon: DollarSign,
    title: 'Cost Saving',
    description: 'Solar energy can significantly reduce electricity bills over time, offering long-term savings on utility costs.',
  },
  {
    icon: Leaf,
    title: 'Environmental Benefits',
    description: 'Solar power is a clean, renewable energy source that reduces carbon footprint and helps combat climate change.',
  },
  {
    icon: Battery,
    title: 'Energy Independence',
    description: 'Solar panels provide homeowners with more control over their energy usage, reducing reliance on traditional energy sources.',
  },
  {
    icon: Home,
    title: 'Increased Home Value',
    description: 'Homes with solar panels typically sell at a premium and are more attractive to eco-conscious buyers.',
  },
  {
    icon: Gift,
    title: 'Government Incentives',
    description: 'Many governments offer incentives, rebates, and tax credits for installing solar panels, making it more affordable.',
  },
  {
    icon: Shield,
    title: 'Long-Term Reliability',
    description: 'Solar panels have minimal maintenance requirements and often come with warranties lasting 25 years.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
}

export default function WhyChoose() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="benefits" className="why-choose">
      <div className="container">
        <div className="why-choose__header">
          <motion.h2
            className="why-choose__title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Why Choose
            <br />
            Residential Solar
            <br />
            Panels?
          </motion.h2>
          <motion.p
            className="why-choose__intro"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            There are many significant benefits to installing residential solar panels
            on your home's roof. With minimal maintenance and long-term reliability,
            residential solar is an excellent choice for those seeking both financial
            and ecological benefits.
          </motion.p>
        </div>

        <motion.div
          ref={ref}
          className="why-choose__grid"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.title}
              className="benefit-card"
              variants={itemVariants}
            >
              <div className="benefit-card__icon">
                <benefit.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="benefit-card__title">{benefit.title}</h3>
              <p className="benefit-card__description">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
