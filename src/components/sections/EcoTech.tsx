import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { Zap } from 'lucide-react'
import './EcoTech.css'

function AnimatedNumber({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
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
      {prefix}{displayValue.toLocaleString()}{suffix}
    </span>
  )
}

export default function EcoTech() {
  return (
    <section id="about" className="eco-tech">
      <div className="container">
        <div className="eco-tech__grid">
          {/* Left Column */}
          <motion.div
            className="eco-tech__left"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="eco-tech__title">
              Eco Technology
              <br />
              Integration
            </h2>
          </motion.div>

          {/* Center Divider */}
          <motion.div
            className="eco-tech__divider"
            initial={{ opacity: 0, scaleY: 0 }}
            whileInView={{ opacity: 1, scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="eco-tech__divider-line" />
            <div className="eco-tech__divider-icon">
              <Zap size={20} />
            </div>
            <div className="eco-tech__divider-line" />
          </motion.div>

          {/* Right Column */}
          <motion.div
            className="eco-tech__right"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="eco-tech__description">
              We integrate smart solar solutions with eco-friendly technology to boost
              efficiency, cut costs, and protect the environment.
            </p>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="eco-tech__stats">
          <motion.div
            className="eco-stat"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="eco-stat__value">
              <AnimatedNumber value={6} prefix="$" suffix=".4M" />
            </div>
            <h3 className="eco-stat__label">Most Cost-effective</h3>
            <p className="eco-stat__description">
              Helped customers save millions in energy costs with affordable solar solutions.
            </p>
          </motion.div>

          <motion.div
            className="eco-stat"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="eco-stat__value">
              <AnimatedNumber value={100} suffix="K+" />
            </div>
            <h3 className="eco-stat__label">Successfully Installation</h3>
            <p className="eco-stat__description">
              Delivered reliable solar systems for homes and businesses across the country.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
