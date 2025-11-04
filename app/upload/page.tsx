'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [progress, setProgress] = useState<string>('')
  const router = useRouter()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0]

      // Validate file type
      const validTypes = [
        'application/pdf',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'text/plain'
      ]
      const validExtensions = ['.pdf', '.docx', '.txt']
      const hasValidType = validTypes.includes(selectedFile.type)
      const hasValidExtension = validExtensions.some(ext =>
        selectedFile.name.toLowerCase().endsWith(ext)
      )

      if (!hasValidType && !hasValidExtension) {
        setError('Please select a valid file (TXT, PDF, or DOCX)')
        setFile(null)
        return
      }

      // Validate file size (max 10MB)
      if (selectedFile.size > 10 * 1024 * 1024) {
        setError('File size must be less than 10MB')
        setFile(null)
        return
      }

      setFile(selectedFile)
      setError(null)
    }
  }

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file')
      return
    }

    setLoading(true)
    setError(null)
    setProgress('Uploading file...')

    try {
      // Step 1: Upload and extract text
      const formData = new FormData()
      formData.append('file', file)

      setProgress('Extracting text from file...')
      const uploadResponse = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      })

      if (!uploadResponse.ok) {
        const errorData = await uploadResponse.json()
        throw new Error(errorData.error || 'Failed to process file')
      }

      const { text, fileName, textLength } = await uploadResponse.json()

      if (!text || text.trim().length === 0) {
        throw new Error('No text content found in the file')
      }

      setProgress(`Text extracted (${textLength} characters). Generating flashcards with AI... (This may take 30-60 seconds on first request)`)

      // Step 2: Generate flashcards
      const generateResponse = await fetch('/api/generate-flashcards', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text }),
        // Add a longer timeout for the client-side fetch
        signal: AbortSignal.timeout(300000) // 5 minutes
      })

      if (!generateResponse.ok) {
        const errorData = await generateResponse.json()
        throw new Error(errorData.error || errorData.details || 'Failed to generate flashcards')
      }

      const { flashcards, count } = await generateResponse.json()

      if (!flashcards || flashcards.length === 0) {
        throw new Error('No flashcards were generated')
      }

      // Step 3: Save to localStorage
      const existingFlashcards = JSON.parse(
        localStorage.getItem('flashcards') || '[]'
      )

      // Add new flashcards with unique IDs
      const maxId = existingFlashcards.length > 0
        ? Math.max(...existingFlashcards.map((f: any) => f.id || 0))
        : 0

      const newFlashcards = flashcards.map((card: any, index: number) => ({
        ...card,
        id: maxId + index + 1
      }))

      const updatedFlashcards = [...existingFlashcards, ...newFlashcards]
      localStorage.setItem('flashcards', JSON.stringify(updatedFlashcards))
      localStorage.setItem('flashcardSource', fileName)
      localStorage.setItem('lastGenerated', new Date().toISOString())

      setProgress(`Success! Generated ${count} flashcards from "${fileName}"`)

      // Redirect to main page after a short delay
      setTimeout(() => {
        router.push('/')
      }, 1500)

    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        setError('Request timed out. The AI service took too long to respond. Please try again.')
      } else {
        setError(err instanceof Error ? err.message : 'An error occurred')
      }
      setProgress('')
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-2xl w-full bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 sm:p-8">
        <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
          Upload Document to Generate Flashcards
        </h1>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Select File (TXT, PDF, or DOCX)
            </label>
            <input
              type="file"
              accept=".txt,.pdf,.docx"
              onChange={handleFileChange}
              className="block w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-lg file:border-0
                file:text-sm file:font-semibold
                file:bg-blue-50 file:text-blue-700
                hover:file:bg-blue-100
                dark:file:bg-blue-900 dark:file:text-blue-300
                cursor-pointer"
              disabled={loading}
            />
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              Maximum file size: 10MB
            </p>
          </div>

          {file && (
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                <span className="font-medium">Selected:</span> {file.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                Size: {(file.size / 1024).toFixed(2)} KB
              </p>
            </div>
          )}

          {progress && (
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-blue-700 dark:text-blue-300">{progress}</p>
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
              <p className="text-sm text-red-700 dark:text-red-300 font-medium">Error:</p>
              <p className="text-sm text-red-600 dark:text-red-400 mt-1">{error}</p>
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={handleUpload}
              disabled={!file || loading}
              className="flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
            >
              {loading ? 'Processing...' : 'Generate Flashcards'}
            </button>

            <button
              onClick={() => router.push('/')}
              className="px-4 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={() => router.push('/')}
              className="w-full py-2 px-4 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
            >
              ← Back to Flashcards
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

