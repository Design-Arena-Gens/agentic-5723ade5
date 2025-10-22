'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface OnboardingModalProps {
  onComplete: (interests: string[]) => void
}

const availableInterests = [
  'Technology',
  'Science',
  'Business',
  'Design',
  'Health',
  'Fitness',
  'Travel',
  'Food',
  'Fashion',
  'Art',
  'Music',
  'Photography',
  'Gaming',
  'Sports',
  'Finance',
  'Marketing',
  'Education',
  'Environment',
  'Politics',
  'Entertainment',
]

export default function OnboardingModal({ onComplete }: OnboardingModalProps) {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const [step, setStep] = useState(0)

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev =>
      prev.includes(interest)
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    )
  }

  const handleContinue = () => {
    if (step === 0 && selectedInterests.length > 0) {
      setStep(1)
    } else if (step === 1) {
      onComplete(selectedInterests)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-8"
      >
        {step === 0 ? (
          <>
            <h2 className="text-4xl font-bold text-center mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Welcome to Content Curator
            </h2>
            <p className="text-center text-gray-600 mb-8">
              Select your interests to get personalized content recommendations
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8 max-h-96 overflow-y-auto">
              {availableInterests.map((interest) => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`p-4 rounded-xl font-semibold transition-all ${
                    selectedInterests.includes(interest)
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>

            <p className="text-center text-sm text-gray-500 mb-4">
              Selected: {selectedInterests.length} interests
            </p>

            <button
              onClick={handleContinue}
              disabled={selectedInterests.length === 0}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
            >
              Continue
            </button>
          </>
        ) : (
          <>
            <h2 className="text-3xl font-bold text-center mb-4">
              How it works
            </h2>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Discover Content</h3>
                  <p className="text-gray-600">Browse curated content cards tailored to your interests</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Swipe to Curate</h3>
                  <p className="text-gray-600">Swipe right to save content you like, left to skip</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Access Saved Content</h3>
                  <p className="text-gray-600">View all your saved content in one place anytime</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleContinue}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-bold text-lg hover:shadow-lg transition-all"
            >
              Start Discovering
            </button>
          </>
        )}
      </motion.div>
    </div>
  )
}
