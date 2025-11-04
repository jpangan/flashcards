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

    const prompt = `Based on the following text, generate 10 flashcards with questions and answers.
Format the response as a JSON array where each item has:
- id: number (sequential starting from 1)
- question: string (clear and concise question)
- answer: string (detailed answer)
- category: string (optional, infer from content)

Text:
${textToProcess}

Return ONLY a valid JSON array, no markdown formatting, no explanations, no code blocks. Start with [ and end with ].`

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
          temperature: 0.7,
          num_predict: 2000,
        }
      }),
      // Add timeout for Cloud Run
      signal: AbortSignal.timeout(300000) // 5 minutes
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Ollama API error:', response.status, errorText)
      throw new Error(`Ollama API error: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    const generatedText = data.response || ''

    if (!generatedText) {
      throw new Error('No response from Ollama')
    }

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

    if (error instanceof Error && error.name === 'AbortError') {
      return NextResponse.json(
        { error: 'Request timeout. The AI service took too long to respond.' },
        { status: 504 }
      )
    }

    return NextResponse.json(
      {
        error: 'Failed to generate flashcards',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

