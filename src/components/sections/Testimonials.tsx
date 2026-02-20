import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import './Testimonials.css'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Lane',
    role: 'Homeowner, USA',
    avatar: '/images/avatar-1.jpg',
    quote: 'Switching to solar was the best decision we made. Our bills dropped instantly, and the team made the whole process stress-free.',
  },
  {
    id: 2,
    name: 'David Kane',
    role: 'Business Owner',
    avatar: '/images/avatar-2.jpg',
    quote: 'As a small business owner, reducing overhead was crucial. With solar, we save thousands every year and show our clients we care about sustainability.',
  },
  {
    id: 3,
    name: 'Maria Rigo',
    role: 'Homeowner, USA',
    avatar: '/images/avatar-3.jpg',
    quote: 'From consultation to installation, everything was handled professionally. I never thought going solar could be this easy.',
  },
  {
    id: 4,
    name: 'James Peter',
    role: 'Property Developer',
    avatar: '/images/avatar-4.jpg',
    quote: 'The system works perfectly, and the after-sales support has been outstanding. I recommend them to anyone considering solar.',
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="testimonials">
      <div className="container">
        <div className="testimonials__header">
          <motion.h2
            className="testimonials__title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            What Our Happy
            <br />
            Customers Say
          </motion.h2>

          <motion.div
            className="testimonials__nav"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <button
              className="testimonials__nav-btn"
              onClick={prevSlide}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              className="testimonials__nav-btn testimonials__nav-btn--primary"
              onClick={nextSlide}
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </motion.div>
        </div>

        <motion.div
          className="testimonials__slider"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              className="testimonials__grid"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
            >
              {testimonials.map((testimonial, index) => {
                const isActive = index === currentIndex
                const isNext = index === (currentIndex + 1) % testimonials.length
                const isPrev = index === (currentIndex - 1 + testimonials.length) % testimonials.length

                if (!isActive && !isNext && !isPrev) return null

                return (
                  <div
                    key={testimonial.id}
                    className={`testimonial-card ${
                      isActive
                        ? 'testimonial-card--active'
                        : isNext || isPrev
                        ? 'testimonial-card--visible'
                        : 'testimonial-card--hidden'
                    }`}
                  >
                    <div className="testimonial-card__header">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="testimonial-card__avatar"
                      />
                      <Quote size={24} className="testimonial-card__quote-icon" />
                    </div>
                    <p className="testimonial-card__quote">{testimonial.quote}</p>
                    <div className="testimonial-card__author">
                      <span className="testimonial-card__name">{testimonial.name}</span>
                      <span className="testimonial-card__role">{testimonial.role}</span>
                    </div>
                  </div>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Dots Indicator */}
        <div className="testimonials__dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`testimonials__dot ${
                index === currentIndex ? 'testimonials__dot--active' : ''
              }`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
