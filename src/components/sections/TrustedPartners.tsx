import { motion } from 'framer-motion'
import './TrustedPartners.css'

const partners = [
  { name: 'g.print', logo: 'g.print' },
  { name: 'AOLmusic', logo: 'AOLmusic' },
  { name: 'TRU-TEST', logo: 'TRU-TEST' },
  { name: 'PSEG', logo: 'PSEG' },
  { name: 'WD Western Digital', logo: 'WD' },
  { name: 'Master-G', logo: 'Master-G' },
]

export default function TrustedPartners() {
  return (
    <section className="trusted-partners">
      <div className="container">
        <motion.h2
          className="trusted-partners__title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Trusted for Quality and Performance
        </motion.h2>

        <motion.div
          className="trusted-partners__logos"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="trusted-partners__track">
            {/* First set */}
            {partners.map((partner) => (
              <div key={`${partner.name}-1`} className="partner-logo">
                <span className="partner-logo__text">{partner.logo}</span>
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {partners.map((partner) => (
              <div key={`${partner.name}-2`} className="partner-logo">
                <span className="partner-logo__text">{partner.logo}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
