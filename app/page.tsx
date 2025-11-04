'use client'

import { useState, useEffect, useCallback } from 'react'
import Flashcard from '@/components/Flashcard'
import { flashcardsData } from '@/data/flashcardsData'

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)

  // Load saved index and dark mode from localStorage
  useEffect(() => {
    const savedIndex = localStorage.getItem('flashcardIndex')
    const savedDarkMode = localStorage.getItem('darkMode') === 'true'

    if (savedIndex !== null) {
      const index = parseInt(savedIndex, 10)
      if (index >= 0 && index < flashcardsData.length) {
        setCurrentIndex(index)
      }
    }

    setDarkMode(savedDarkMode)
    if (savedDarkMode) {
      document.documentElement.classList.add('dark')
    }
  }, [])

  // Save current index to localStorage
  useEffect(() => {
    localStorage.setItem('flashcardIndex', currentIndex.toString())
  }, [currentIndex])

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    localStorage.setItem('darkMode', newDarkMode.toString())

    if (newDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  // Navigate to next card
  const nextCard = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % flashcardsData.length)
    setIsFlipped(false)
  }, [])

  // Navigate to previous card
  const prevCard = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + flashcardsData.length) % flashcardsData.length)
    setIsFlipped(false)
  }, [])

  // Jump to specific card
  const jumpToCard = (index: number) => {
    setCurrentIndex(index)
    setIsFlipped(false)
  }

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        prevCard()
      } else if (e.key === 'ArrowRight') {
        nextCard()
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        setIsFlipped((prev) => !prev)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [prevCard, nextCard])

  // Touch gesture handlers
  const minSwipeDistance = 50

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return

    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance

    if (isLeftSwipe) {
      nextCard()
    }
    if (isRightSwipe) {
      prevCard()
    }
  }

  const currentCard = flashcardsData[currentIndex]

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-2 md:p-4">
      {/* Header with Dark Mode Toggle and Progress */}
      <div className="w-full mb-4 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="text-base md:text-lg lg:text-xl text-gray-600 dark:text-gray-400 font-medium">
            Card {currentIndex + 1} of {flashcardsData.length}
          </div>
          {currentCard.category && (
            <span className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs md:text-sm font-medium">
              {currentCard.category}
            </span>
          )}
        </div>
        <button
          onClick={toggleDarkMode}
          className="px-4 py-2 md:px-6 md:py-3 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-lg md:text-xl"
          aria-label="Toggle dark mode"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>

      {/* Flashcard */}
      <div
        className="w-full flex items-center justify-center flex-1 mb-2"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <Flashcard
          question={currentCard.question}
          answer={currentCard.answer}
          isFlipped={isFlipped}
          onFlip={() => setIsFlipped((prev) => !prev)}
        />
      </div>

      {/* Navigation Controls */}
      <div className="w-full flex flex-col items-center gap-4 md:gap-6 pb-2">
        {/* Prev/Next Buttons */}
        <div className="flex items-center gap-3 md:gap-4">
          <button
            onClick={prevCard}
            className="px-6 py-3 md:px-8 md:py-4 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold transition-colors text-base md:text-lg lg:text-xl"
            aria-label="Previous card"
          >
            ← Previous
          </button>
          <button
            onClick={() => setIsFlipped((prev) => !prev)}
            className="px-6 py-3 md:px-8 md:py-4 rounded-lg bg-gray-600 hover:bg-gray-700 dark:bg-gray-500 dark:hover:bg-gray-600 text-white font-semibold transition-colors text-base md:text-lg lg:text-xl"
            aria-label="Flip card"
          >
            Flip Card
          </button>
          <button
            onClick={nextCard}
            className="px-6 py-3 md:px-8 md:py-4 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold transition-colors text-base md:text-lg lg:text-xl"
            aria-label="Next card"
          >
            Next →
          </button>
        </div>

        {/* Card Index Dots */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-full px-4">
          {flashcardsData.map((_, index) => (
            <button
              key={index}
              onClick={() => jumpToCard(index)}
              className={`h-3 md:h-4 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-blue-600 dark:bg-blue-500 w-8 md:w-10'
                  : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 w-3 md:w-4'
              }`}
              aria-label={`Go to card ${index + 1}`}
            />
          ))}
        </div>

        {/* Keyboard Shortcuts Hint */}
        <div className="mt-2 text-sm md:text-base text-gray-500 dark:text-gray-400 text-center">
          <p>Use ← → arrow keys to navigate, Space or Enter to flip</p>
        </div>
      </div>
    </main>
  )
}

