import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { originalUrl, customCode } = body;

    // Call backend API
    const backendUrl = process.env.BACKEND_URL || 'http://localhost:3001';
    const response = await fetch(`${backendUrl}/api/shorten`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ originalUrl, customCode }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json({ error: data.error }, { status: response.status });
    }

    // Build short URL using frontend host
    const host = request.headers.get('host') || 'localhost:3000';
    const protocol = request.headers.get('x-forwarded-proto') || 'http';
    const baseUrl = `${protocol}://${host}`;

    return NextResponse.json({
      ...data,
      shortUrl: `${baseUrl}/${data.shortCode}`,
    });
  } catch (error) {
    console.error('Error in /api/shorten:', error);
    return NextResponse.json(
      { error: 'Could not connect to the backend server. Please ensure it is running.' },
      { status: 500 }
    );
  }
}
