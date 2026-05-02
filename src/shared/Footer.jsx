import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PaperAirplaneIcon, XMarkIcon } from '@heroicons/react/24/outline'
import emailjs from '@emailjs/browser'

const MotionButton = motion.button
const MotionDiv = motion.div

const currentFocus = [
  'Internal product development',
  'Full-stack web applications',
  'Learning systems and workflow tooling',
  'Mainframe modernization support',
]

function Footer() {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const serviceId = 'service_7hee5q3'
      const templateId = 'template_wi49nz1'
      const publicKey = 'H62VOJ-uetCP90fvd'

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        to_name: 'Indranil',
        reply_to: formData.email,
      }

      await emailjs.send(serviceId, templateId, templateParams, publicKey)

      alert('Thank you for your message! I will get back to you soon.')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setIsContactFormOpen(false)
    } catch (error) {
      console.error('Failed to send email:', error)
      alert('Sorry, there was an error sending your message. Please try again or contact me directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <footer id="contact" className="app-footer border-t border-gray-800 bg-gray-900">
      <div className="portfolio-shell py-16">
        <div className="surface-card contact-banner">
          <div className="max-w-2xl">
            <span className="section-kicker">
              <span className="section-kicker-line" />
              Contact
            </span>
            <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
              Looking for an engineer who enjoys real workflow problems and clear execution?
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-700">
              I am open to conversations around full-stack engineering, internal tools, modernization work, and product-minded delivery.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="mailto:indra.babai.9898@gmail.com" className="app-cta inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold">
              Email Me
            </a>
            <MotionButton
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsContactFormOpen(true)}
              className="app-secondary-cta inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold"
            >
              Open Contact Form
            </MotionButton>
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.1fr_1fr_1fr]">
          <div className="surface-card footer-card">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-400">Profile</p>
            <h3 className="mt-3 text-2xl font-semibold text-gray-900">Indranil Dhara</h3>
            <p className="mt-4 text-base leading-7 text-gray-700">
              System Engineer at Infosys, building practical software experiences across learning systems, workflow tooling, and web application delivery.
            </p>
          </div>

          <div className="surface-card footer-card">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-400">Contact Details</p>
            <div className="mt-4 space-y-3 text-base text-gray-700">
              <p>indra.babai.9898@gmail.com</p>
              <p>+91 9641166483</p>
              <p>+91 7699767935</p>
              <p>Mysore, Karnataka, India</p>
            </div>
          </div>

          <div className="surface-card footer-card">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-400">Current Focus</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {currentFocus.map((item) => (
                <span key={item} className="portfolio-pill">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-gray-800 pt-6 text-sm text-gray-400 md:flex-row md:items-center">
          <p>Copyright 2025 Indranil Dhara. Built as a professional portfolio with a recruiter-first reading flow.</p>
          <p>Theme inspired by the Codex Gruvbox-style workspace palette.</p>
        </div>
      </div>

      <AnimatePresence>
        {isContactFormOpen && (
          <MotionDiv
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            onClick={() => setIsContactFormOpen(false)}
          >
            <MotionDiv
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-gray-800 px-6 py-4">
                <h3 className="text-xl font-bold text-white">Start a Conversation</h3>
                <button
                  onClick={() => setIsContactFormOpen(false)}
                  className="cursor-pointer rounded-full p-2 transition-colors duration-200 hover:bg-gray-800"
                  aria-label="Close form"
                >
                  <XMarkIcon className="h-5 w-5 text-gray-400" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 p-6">
                <div>
                  <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-300">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-400 focus:border-transparent focus:ring-2 focus:ring-orange-400"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-300">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-400 focus:border-transparent focus:ring-2 focus:ring-orange-400"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="mb-1 block text-sm font-medium text-gray-300">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full cursor-pointer rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white focus:border-transparent focus:ring-2 focus:ring-orange-400"
                  >
                    <option value="">Select a subject</option>
                    <option value="hiring-opportunity">Hiring Opportunity</option>
                    <option value="project-collaboration">Project Collaboration</option>
                    <option value="technical-discussion">Technical Discussion</option>
                    <option value="mentoring-networking">Mentoring or Networking</option>
                    <option value="general-inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="mb-1 block text-sm font-medium text-gray-300">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full resize-none rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-400 focus:border-transparent focus:ring-2 focus:ring-orange-400"
                    placeholder="Tell me a little about the role, project, or reason for reaching out."
                  />
                </div>

                <div className="flex gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setIsContactFormOpen(false)}
                    disabled={isSubmitting}
                    className="flex-1 cursor-pointer rounded-lg border border-gray-700 px-4 py-2 text-sm font-medium text-gray-300 transition-colors duration-200 hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <MotionButton
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="app-cta flex-1 cursor-pointer rounded-lg px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : (
                      <span className="inline-flex items-center justify-center gap-2">
                        <PaperAirplaneIcon className="h-4 w-4" />
                        Send Message
                      </span>
                    )}
                  </MotionButton>
                </div>
              </form>
            </MotionDiv>
          </MotionDiv>
        )}
      </AnimatePresence>
    </footer>
  )
}

export default Footer
