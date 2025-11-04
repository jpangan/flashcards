'use client'

import { useState, useEffect, useCallback } from 'react'
import Flashcard from '@/components/Flashcard'
import { flashcardsData as staticFlashcardsData } from '@/data/flashcardsData'
import Link from 'next/link'

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)
  const [flashcards, setFlashcards] = useState(staticFlashcardsData)

  // Load flashcards from localStorage on mount
  useEffect(() => {
    const loadFlashcards = () => {
      try {
        const saved = localStorage.getItem('flashcards')
        if (saved) {
          const parsed = JSON.parse(saved)
          if (Array.isArray(parsed) && parsed.length > 0) {
            setFlashcards(parsed)
            return
          }
        }
      } catch (error) {
        console.error('Failed to load flashcards from localStorage:', error)
      }
      // Fallback to static data
      setFlashcards(staticFlashcardsData)
    }

    loadFlashcards()
  }, [])

  // Load saved index and dark mode from localStorage
  useEffect(() => {
    const savedIndex = localStorage.getItem('flashcardIndex')
    const savedDarkMode = localStorage.getItem('darkMode') === 'true'

    if (savedIndex !== null) {
      const index = parseInt(savedIndex, 10)
      if (index >= 0 && index < flashcards.length) {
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
    setCurrentIndex((prev) => (prev + 1) % flashcards.length)
    setIsFlipped(false)
  }, [flashcards.length])

  // Navigate to previous card
  const prevCard = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length)
    setIsFlipped(false)
  }, [flashcards.length])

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

  const currentCard = flashcards[currentIndex]

  if (!currentCard) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
            No flashcards available
          </p>
          <Link
            href="/upload"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
          >
            Upload Document to Generate Flashcards
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="h-screen flex flex-col overflow-hidden p-1 sm:p-2 md:p-3">
      {/* Header with Dark Mode Toggle and Progress */}
      <div className="w-full flex-shrink-0 mb-1 sm:mb-2 flex items-center justify-between px-2 sm:px-4">
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <div className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-600 dark:text-gray-400 font-medium">
            Card {currentIndex + 1} of {flashcards.length}
          </div>
          {currentCard.category && (
            <span className="px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs sm:text-sm font-medium">
              {currentCard.category}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/upload"
            className="px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-green-600 hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 text-white text-xs sm:text-sm font-medium transition-colors"
            title="Upload document to generate flashcards"
          >
            📄 Upload
          </Link>
          <button
            onClick={toggleDarkMode}
            className="px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm sm:text-base md:text-lg flex-shrink-0"
            aria-label="Toggle dark mode"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>

      {/* Flashcard */}
      <div
        className="w-full flex-1 flex items-center justify-center min-h-0 overflow-hidden"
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
      <div className="w-full flex-shrink-0 flex flex-col items-center gap-1 sm:gap-2 md:gap-3 mt-4 pb-1 sm:pb-2">
        {/* Prev/Next Buttons */}
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4 flex-wrap justify-center">
          <button
            onClick={prevCard}
            className="px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold transition-colors text-xs sm:text-sm md:text-base lg:text-lg"
            aria-label="Previous card"
          >
            ← Previous
          </button>
          <button
            onClick={() => setIsFlipped((prev) => !prev)}
            className="px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-2.5 rounded-lg bg-gray-600 hover:bg-gray-700 dark:bg-gray-500 dark:hover:bg-gray-600 text-white font-semibold transition-colors text-xs sm:text-sm md:text-base lg:text-lg"
            aria-label="Flip card"
          >
            Flip Card
          </button>
          <button
            onClick={nextCard}
            className="px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold transition-colors text-xs sm:text-sm md:text-base lg:text-lg"
            aria-label="Next card"
          >
            Next →
          </button>
        </div>

        {/* Card Index Dots */}
        <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 max-w-full px-2 sm:px-4">
          {flashcards.map((_, index) => (
            <button
              key={index}
              onClick={() => jumpToCard(index)}
              className={`h-2 sm:h-2.5 md:h-3 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-blue-600 dark:bg-blue-500 w-6 sm:w-7 md:w-8'
                  : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 w-2 sm:w-2.5 md:w-3'
              }`}
              aria-label={`Go to card ${index + 1}`}
            />
          ))}
        </div>

        {/* Keyboard Shortcuts Hint */}
        <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 text-center">
          <p>Use ← → arrow keys to navigate, Space or Enter to flip</p>
        </div>
      </div>
    </main>
  )
}

