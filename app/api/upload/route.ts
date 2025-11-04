import { NextRequest, NextResponse } from 'next/server'
import pdfParse from 'pdf-parse'
import mammoth from 'mammoth'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const fileName = file.name
    const fileType = file.type

    let textContent = ''

    // Extract text based on file type
    if (fileType === 'application/pdf' || fileName.endsWith('.pdf')) {
      try {
        const pdfData = await pdfParse(buffer)
        textContent = pdfData.text
      } catch (error) {
        return NextResponse.json({ error: 'Failed to parse PDF file' }, { status: 400 })
      }
    } else if (
      fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      fileName.endsWith('.docx')
    ) {
      try {
        const result = await mammoth.extractRawText({ buffer })
        textContent = result.value
      } catch (error) {
        return NextResponse.json({ error: 'Failed to parse DOCX file' }, { status: 400 })
      }
    } else if (fileType === 'text/plain' || fileName.endsWith('.txt')) {
      textContent = buffer.toString('utf-8')
    } else {
      return NextResponse.json(
        { error: 'Unsupported file type. Please upload TXT, PDF, or DOCX files.' },
        { status: 400 }
      )
    }

    if (!textContent || textContent.trim().length === 0) {
      return NextResponse.json({ error: 'No text content found in file' }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      text: textContent,
      fileName: fileName,
      textLength: textContent.length
    })

  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: 'Failed to process file', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

