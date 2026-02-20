import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import './Impact.css'

function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      const duration = 2000
      const steps = 60
      const stepValue = value / steps
      let current = 0
      
      const timer = setInterval(() => {
        current += stepValue
        if (current >= value) {
          setDisplayValue(value)
          clearInterval(timer)
        } else {
          setDisplayValue(Math.floor(current))
        }
      }, duration / steps)

      return () => clearInterval(timer)
    }
  }, [isInView, value])

  return (
    <span ref={ref}>
      {displayValue.toLocaleString()}{suffix}
    </span>
  )
}

const stats = [
  {
    value: 1250,
    suffix: '+',
    label: 'Solar Systems Installed',
    description: 'Helping families and companies switch to renewable energy seamlessly.',
  },
  {
    value: 3.5,
    prefix: '$',
    suffix: 'M+',
    label: 'In Energy Savings',
    description: 'Our clients reduced electricity costs significantly with solar solutions.',
  },
  {
    value: 8500,
    suffix: '+',
    label: 'Tons of CO₂ Reduced',
    description: 'Making a positive impact on the environment by lowering carbon emissions.',
  },
  {
    value: 95,
    suffix: '%',
    label: 'Customer Satisfaction',
    description: 'We proudly maintain high ratings thanks to reliable service and support.',
  },
]

export default function Impact() {
  return (
    <section id="impact" className="impact">
      <div className="impact__container">
        {/* Image Side */}
        <motion.div
          className="impact__image-wrapper"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="/images/impact-solar.jpg"
            alt="Solar panels installation"
            className="impact__image"
          />
        </motion.div>

        {/* Content Side */}
        <div className="impact__content">
          <div className="impact__content-inner">
            <motion.h2
              className="impact__title"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Our Impact in the
              <br />
              Last Year
            </motion.h2>

            <motion.div
              className="impact__stats"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="impact-stat"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  <div className="impact-stat__value">
                    {stat.prefix && <span>{stat.prefix}</span>}
                    <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                  </div>
                  <h3 className="impact-stat__label">{stat.label}</h3>
                  <p className="impact-stat__description">{stat.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
