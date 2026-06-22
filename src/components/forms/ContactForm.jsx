import { useState } from 'react'
import { motion } from 'framer-motion'
import Button from '../ui/Button'

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email address'
    if (!form.message.trim()) errs.message = 'Message is required'
    return errs
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) return setErrors(errs)
    setSubmitted(true)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card-gold p-12 text-center"
      >
        <div className="w-20 h-20 mx-auto rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="font-display text-2xl font-bold gold-text-gradient mb-3">Message Sent</h3>
        <p className="text-white/50 text-base mb-6">
          Thank you for reaching out. We'll respond within 24 hours.
        </p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>
          Send Another Message
        </Button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card-gold p-8 md:p-10" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="ct-name" className="form-label">Name *</label>
          <input
            id="ct-name"
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className={`form-input ${errors.name ? 'border-red-500/50' : ''}`}
          />
          {errors.name && <p className="form-error">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="ct-email" className="form-label">Email *</label>
          <input
            id="ct-email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className={`form-input ${errors.email ? 'border-red-500/50' : ''}`}
          />
          {errors.email && <p className="form-error">{errors.email}</p>}
        </div>
        <div className="md:col-span-2">
          <label htmlFor="ct-subject" className="form-label">Subject</label>
          <input
            id="ct-subject"
            type="text"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="How can we help?"
            className="form-input"
          />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="ct-message" className="form-label">Message *</label>
          <textarea
            id="ct-message"
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            placeholder="Tell us more..."
            className={`form-input resize-none ${errors.message ? 'border-red-500/50' : ''}`}
          />
          {errors.message && <p className="form-error">{errors.message}</p>}
        </div>
      </div>
      <div className="mt-8">
        <Button variant="primary" size="lg" type="submit" className="w-full md:w-auto">
          Send Message
        </Button>
      </div>
    </form>
  )
}