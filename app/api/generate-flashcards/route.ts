import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json()

    if (!text || typeof text !== 'string') {
      return NextResponse.json({ error: 'No text provided' }, { status: 400 })
    }

    // Get Ollama URL from environment variable
    const OLLAMA_URL = process.env.OLLAMA_URL || 'https://ollama-flashcards-service-tc7vsenpua-uc.a.run.app'

    // Limit text to avoid token limits (first 4000 characters)
    const textToProcess = text.substring(0, 4000)

    const prompt = `Generate 10 flashcards from this text. Return ONLY a JSON array:
[
  {"id": 1, "question": "...", "answer": "...", "category": "..."},
  {"id": 2, "question": "...", "answer": "...", "category": "..."}
]

Text:
${textToProcess}

JSON only, no markdown, no explanations:`

    console.log('Calling Ollama at:', OLLAMA_URL)
    console.log('Prompt length:', prompt.length)

    const startTime = Date.now()
    const response = await fetch(`${OLLAMA_URL}/api/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama3.2',
        prompt: prompt,
        stream: false,
        options: {
          temperature: 0.5, // Lower temperature for more focused output
          num_predict: 2000, // Enough for 10 flashcards
        }
      }),
      // Add timeout for Cloud Run - reduced to 2 minutes for faster failure detection
      signal: AbortSignal.timeout(120000) // 2 minutes
    })

    const elapsedTime = Date.now() - startTime
    console.log(`Ollama response status: ${response.status} ${response.statusText} (took ${elapsedTime}ms)`)

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Ollama API error:', response.status, errorText)
      throw new Error(`Ollama API error: ${response.status} ${response.statusText}. Details: ${errorText}`)
    }

    const data = await response.json()
    console.log('Ollama response data keys:', Object.keys(data))
    console.log('Response length:', data.response ? data.response.length : 0)

    const generatedText = data.response || ''

    if (!generatedText) {
      console.error('Empty response from Ollama. Full data:', JSON.stringify(data, null, 2))
      throw new Error('No response from Ollama')
    }

    console.log('Generated text preview (first 200 chars):', generatedText.substring(0, 200))

    // Extract JSON from response (sometimes Ollama adds extra text)
    let flashcards = []

    try {
      // Try to find JSON array in the response
      const jsonMatch = generatedText.match(/\[[\s\S]*\]/)

      if (jsonMatch) {
        flashcards = JSON.parse(jsonMatch[0])
      } else {
        // Fallback: try to parse the entire response
        flashcards = JSON.parse(generatedText.trim())
      }
    } catch (parseError) {
      console.error('Failed to parse Ollama response:', generatedText)
      throw new Error('Failed to parse flashcards from AI response. The AI may not have returned valid JSON.')
    }

    // Validate and format flashcards
    if (!Array.isArray(flashcards)) {
      throw new Error('AI response is not an array')
    }

    const formattedFlashcards = flashcards
      .filter((card: any) => card && (card.question || card.answer))
      .map((card: any, index: number) => ({
        id: card.id || index + 1,
        question: card.question || 'Question not generated',
        answer: card.answer || 'Answer not generated',
        category: card.category || 'Generated'
      }))

    if (formattedFlashcards.length === 0) {
      throw new Error('No valid flashcards generated')
    }

    return NextResponse.json({
      success: true,
      flashcards: formattedFlashcards,
      count: formattedFlashcards.length
    })

  } catch (error) {
    console.error('Generation error:', error)
    console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace')
    console.error('Error name:', error instanceof Error ? error.name : 'Unknown')

    if (error instanceof Error && error.name === 'AbortError') {
      return NextResponse.json(
        { error: 'Request timeout. The AI service took too long to respond.' },
        { status: 504 }
      )
    }

    // Return more detailed error information
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    const errorDetails = error instanceof Error ? error.stack : String(error)

    return NextResponse.json(
      {
        error: 'Failed to generate flashcards',
        details: errorMessage,
        debug: process.env.NODE_ENV === 'development' ? errorDetails : undefined
      },
      { status: 500 }
    )
  }
}

