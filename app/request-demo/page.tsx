'use client'
'Request For Demo'


import { useState } from 'react'
import { Send, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const modeOptions = ['FPV', 'Servile', 'logi stick', 'kamikaze', 'Fixed Wing', 'Vdol']

export default function RequestDemo() {
  const [formData, setFormData] = useState({
    mtw: '',
    range: '',
    payload: '',
    mode: [] as string[],
    endurance: '',
    swarm: '',
    comments: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleModeChange = (option: string) => {
    setFormData(prev => ({
      ...prev,
      mode: prev.mode.includes(option)
        ? prev.mode.filter(m => m !== option)
        : [...prev.mode, option]
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage('')

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (result.success) {
        setSubmitMessage('Thank you for your demo request! We will contact you soon.')
        setFormData({
          mtw: '',
          range: '',
          payload: '',
          mode: [],
          endurance: '',
          swarm: '',
          comments: '',
        })
      } else {
        setSubmitMessage('Failed to send request. Please try again.')
      }
    } catch (error) {
      console.error('Error:', error)
      setSubmitMessage('An error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark-950 pt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-400 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Request For Demo
          </h1>
          <p className="text-xl text-gray-400">
            Fill out the form below to request a demo of our drone solutions
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gradient-to-br from-dark-800 to-dark-900 rounded-2xl p-8 border border-dark-700">
          <div className="grid gap-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="mtw" className="block text-white font-medium mb-2">
                  Maximum Take-off Weight (MTW)
                </label>
                <input
                  type="number"
                  id="mtw"
                  name="mtw"
                  value={formData.mtw}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="Enter MTW in kg"
                />
              </div>

              <div>
                <label htmlFor="range" className="block text-white font-medium mb-2">
                  Range
                </label>
                <input
                  type="number"
                  id="range"
                  name="range"
                  value={formData.range}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="Enter range in km"
                />
              </div>
            </div>

            <div>
              <label htmlFor="payload" className="block text-white font-medium mb-2">
                Payload Requirement
              </label>
              <input
                type="text"
                id="payload"
                name="payload"
                value={formData.payload}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 transition-colors"
                placeholder="Describe payload requirements"
              />
            </div>

            <div>
              <label className="block text-white font-medium mb-2">
                Mode (Select multiple)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {modeOptions.map((option) => (
                  <label key={option} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.mode.includes(option)}
                      onChange={() => handleModeChange(option)}
                      className="w-4 h-4 text-primary-500 bg-dark-700 border-dark-600 rounded focus:ring-primary-500 focus:ring-2"
                    />
                    <span className="text-gray-300">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="endurance" className="block text-white font-medium mb-2">
                  Endurance
                </label>
                <input
                  type="number"
                  id="endurance"
                  name="endurance"
                  value={formData.endurance}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="Enter endurance in minutes"
                />
              </div>

              <div>
                <label htmlFor="swarm" className="block text-white font-medium mb-2">
                  Swarm
                </label>
                <input
                  type="number"
                  id="swarm"
                  name="swarm"
                  value={formData.swarm}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 transition-colors"
                  placeholder="Enter number of drones"
                />
              </div>
            </div>

            <div>
              <label htmlFor="comments" className="block text-white font-medium mb-2">
                Comments
              </label>
              <textarea
                id="comments"
                name="comments"
                value={formData.comments}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 transition-colors resize-none"
                placeholder="Any additional details or requirements..."
              />
            </div>

            {submitMessage && (
              <div className={`p-4 rounded-xl ${submitMessage.includes('Thank you') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                {submitMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Send Request'}
              <Send className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
