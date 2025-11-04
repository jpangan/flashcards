'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface FlashcardProps {
  question: string
  answer: string
  isFlipped: boolean
  onFlip: () => void
}

export default function Flashcard({ question, answer, isFlipped, onFlip }: FlashcardProps) {
  return (
    <div className="w-full h-full max-w-full max-h-full mx-auto perspective-1000">
      <div
        className="relative w-full h-full preserve-3d cursor-pointer"
        onClick={onFlip}
      >
        {/* Front Side */}
        <motion.div
          className="absolute w-full h-full backface-hidden rounded-lg sm:rounded-xl shadow-2xl bg-white dark:bg-gray-800 border-2 md:border-4 border-gray-200 dark:border-gray-700"
          initial={false}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="flex items-center justify-center h-full p-4 sm:p-6 md:p-8 lg:p-12">
            <p className="text-lg sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-semibold text-center text-gray-900 dark:text-gray-100 leading-tight">
              {question}
            </p>
          </div>
        </motion.div>

        {/* Back Side */}
        <motion.div
          className="absolute w-full h-full backface-hidden rounded-lg sm:rounded-xl shadow-2xl bg-blue-50 dark:bg-blue-900/20 border-2 md:border-4 border-blue-200 dark:border-blue-700"
          initial={false}
          animate={{ rotateY: isFlipped ? 0 : -180 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
          style={{ transformStyle: 'preserve-3d', rotateY: 180 }}
        >
          <div className="flex items-center justify-center h-full p-4 sm:p-6 md:p-8 lg:p-12">
            <p className="text-base sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-center text-gray-900 dark:text-gray-100 leading-tight whitespace-pre-line">
              {answer}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

