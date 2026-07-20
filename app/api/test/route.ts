import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const response = await fetch('http://localhost:5000/api/health')
    
    if (!response.ok) {
      return NextResponse.json(
        { error: `Backend not responding: ${response.status}` },
        { status: 500 }
      )
    }
    
    const data = await response.json()
    return NextResponse.json({ 
      message: 'Backend is running',
      backend: data 
    })
  } catch (error) {
    console.error('Backend health check failed:', error)
    return NextResponse.json(
      {
        error: 'Backend connection failed',
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    )
  }
}
