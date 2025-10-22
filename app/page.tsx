'use client'

import { useState, useEffect } from 'react'
import SwipeCard from '@/components/SwipeCard'
import OnboardingModal from '@/components/OnboardingModal'
import SavedContent from '@/components/SavedContent'

export interface ContentCard {
  id: string
  title: string
  description: string
  category: string
  imageUrl: string
  source: string
  tags: string[]
}

export default function Home() {
  const [userInterests, setUserInterests] = useState<string[]>([])
  const [showOnboarding, setShowOnboarding] = useState(true)
  const [cards, setCards] = useState<ContentCard[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [savedCards, setSavedCards] = useState<ContentCard[]>([])
  const [showSaved, setShowSaved] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('userInterests')
    if (saved) {
      setUserInterests(JSON.parse(saved))
      setShowOnboarding(false)
    }
  }, [])

  useEffect(() => {
    const savedContent = localStorage.getItem('savedCards')
    if (savedContent) {
      setSavedCards(JSON.parse(savedContent))
    }
  }, [])

  useEffect(() => {
    if (userInterests.length > 0 && cards.length === 0) {
      fetchContent()
    }
  }, [userInterests])

  const fetchContent = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ interests: userInterests }),
      })
      const data = await response.json()
      setCards(data.cards || [])
    } catch (error) {
      console.error('Error fetching content:', error)
    }
    setLoading(false)
  }

  const handleComplete = (interests: string[]) => {
    setUserInterests(interests)
    localStorage.setItem('userInterests', JSON.stringify(interests))
    setShowOnboarding(false)
  }

  const handleSwipe = (direction: 'left' | 'right') => {
    if (direction === 'right' && cards[currentIndex]) {
      const newSaved = [...savedCards, cards[currentIndex]]
      setSavedCards(newSaved)
      localStorage.setItem('savedCards', JSON.stringify(newSaved))
    }

    setCurrentIndex(prev => prev + 1)

    if (currentIndex >= cards.length - 2) {
      fetchContent()
    }
  }

  const handleReset = () => {
    localStorage.removeItem('userInterests')
    localStorage.removeItem('savedCards')
    setUserInterests([])
    setSavedCards([])
    setCards([])
    setCurrentIndex(0)
    setShowOnboarding(true)
  }

  if (showOnboarding) {
    return <OnboardingModal onComplete={handleComplete} />
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Content Curator
          </h1>
          <div className="flex gap-2">
            <button
              onClick={() => setShowSaved(!showSaved)}
              className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all"
            >
              <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
              </svg>
              {savedCards.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {savedCards.length}
                </span>
              )}
            </button>
            <button
              onClick={handleReset}
              className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all"
              title="Reset preferences"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </div>

        {showSaved ? (
          <SavedContent cards={savedCards} onClose={() => setShowSaved(false)} />
        ) : (
          <>
            <div className="text-center mb-4">
              <p className="text-sm text-gray-600">
                Swipe right to save • Swipe left to skip
              </p>
            </div>

            {loading && cards.length === 0 ? (
              <div className="flex items-center justify-center h-[500px]">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600"></div>
              </div>
            ) : cards.length > 0 && currentIndex < cards.length ? (
              <SwipeCard
                card={cards[currentIndex]}
                onSwipe={handleSwipe}
              />
            ) : (
              <div className="bg-white rounded-2xl shadow-xl p-8 text-center h-[500px] flex flex-col items-center justify-center">
                <p className="text-lg text-gray-600 mb-4">No more content available</p>
                <button
                  onClick={fetchContent}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-lg transition-all"
                >
                  Load More
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  )
}
