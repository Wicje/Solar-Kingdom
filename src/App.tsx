import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navigation from './components/Navigation'
import Hero from './components/sections/Hero'
import WhyChoose from './components/sections/WhyChoose'
import SolarSolutions from './components/sections/SolarSolutions'
import EcoTech from './components/sections/EcoTech'
import TrustedPartners from './components/sections/TrustedPartners'
import Process from './components/sections/Process'
import Impact from './components/sections/Impact'
import Testimonials from './components/sections/Testimonials'
import CTA from './components/sections/CTA'
import Contact from './components/sections/Contact'
import './App.css'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate initial load
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <motion.div
          key="loader"
          className="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="loader-spinner" />
        </motion.div>
      ) : (
        <motion.div
          key="app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Navigation />
          <main>
            <Hero />
            <WhyChoose />
            <SolarSolutions />
            <EcoTech />
            <TrustedPartners />
            <Process />
            <Impact />
            <Testimonials />
            <CTA />
            <Contact />
          </main>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default App
