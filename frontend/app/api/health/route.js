import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import mongoose from 'mongoose';

export async function GET() {
  try {
    await connectDB();
    return NextResponse.json({
      status: 'ok',
      database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    });
  } catch (error) {
    return NextResponse.json({
      status: 'degraded',
      database: 'disconnected',
      error: error.message,
    });
  }
}
