import { useState } from 'react'
import { motion } from 'framer-motion'
import Button from '../ui/Button'

const initialState = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  guests: '2',
  requests: '',
}

const timeSlots = [
  '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM',
  '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM',
]

export default function ReservationForm() {
  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Full name is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Please enter a valid email'
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required'
    else if (!/^[\d\s\-+()]{7,}$/.test(form.phone)) newErrors.phone = 'Please enter a valid phone number'
    if (!form.date) newErrors.date = 'Please select a date'
    if (!form.time) newErrors.time = 'Please select a time'
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setSubmitted(true)
    setForm(initialState)
    setErrors({})
  }

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0]

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card-gold p-12 text-center"
      >
        <div className="w-20 h-20 mx-auto rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display text-2xl font-bold gold-text-gradient mb-3">
          Reservation Confirmed
        </h3>
        <p className="text-white/50 text-base mb-6">
          Thank you for choosing AURUM. We've sent a confirmation to your email.
          Our team looks forward to welcoming you.
        </p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>
          Make Another Reservation
        </Button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card-gold p-8 md:p-10" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label htmlFor="res-name" className="form-label">Full Name *</label>
          <input
            id="res-name"
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="John Doe"
            className={`form-input ${errors.name ? 'border-red-500/50' : ''}`}
          />
          {errors.name && <p className="form-error">{errors.name}</p>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="res-email" className="form-label">Email Address *</label>
          <input
            id="res-email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className={`form-input ${errors.email ? 'border-red-500/50' : ''}`}
          />
          {errors.email && <p className="form-error">{errors.email}</p>}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="res-phone" className="form-label">Phone Number *</label>
          <input
            id="res-phone"
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+1 (555) 000-0000"
            className={`form-input ${errors.phone ? 'border-red-500/50' : ''}`}
          />
          {errors.phone && <p className="form-error">{errors.phone}</p>}
        </div>

        {/* Guests */}
        <div>
          <label htmlFor="res-guests" className="form-label">Number of Guests</label>
          <select
            id="res-guests"
            name="guests"
            value={form.guests}
            onChange={handleChange}
            className="form-input appearance-none cursor-pointer"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n} className="bg-dark-600 text-cream">
                {n} {n === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
            <option value="9+" className="bg-dark-600 text-cream">9+ Guests (Private Dining)</option>
          </select>
        </div>

        {/* Date */}
        <div>
          <label htmlFor="res-date" className="form-label">Preferred Date *</label>
          <input
            id="res-date"
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            min={today}
            className={`form-input ${errors.date ? 'border-red-500/50' : ''}`}
          />
          {errors.date && <p className="form-error">{errors.date}</p>}
        </div>

        {/* Time */}
        <div>
          <label htmlFor="res-time" className="form-label">Preferred Time *</label>
          <select
            id="res-time"
            name="time"
            value={form.time}
            onChange={handleChange}
            className={`form-input appearance-none cursor-pointer ${errors.time ? 'border-red-500/50' : ''}`}
          >
            <option value="" className="bg-dark-600 text-white/30">Select a time</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot} className="bg-dark-600 text-cream">
                {slot}
              </option>
            ))}
          </select>
          {errors.time && <p className="form-error">{errors.time}</p>}
        </div>

        {/* Special Requests */}
        <div className="md:col-span-2">
          <label htmlFor="res-requests" className="form-label">Special Requests</label>
          <textarea
            id="res-requests"
            name="requests"
            value={form.requests}
            onChange={handleChange}
            rows={4}
            placeholder="Dietary restrictions, special occasions, seating preferences..."
            className="form-input resize-none"
          />
        </div>
      </div>

      {/* Submit */}
      <div className="mt-8">
        <Button variant="primary" size="lg" type="submit" className="w-full md:w-auto">
          Confirm Reservation
        </Button>
        <p className="text-white/25 text-xs mt-4">
          By submitting, you agree to our reservation policy. Cancellations must be made 24 hours in advance.
        </p>
      </div>
    </form>
  )
}