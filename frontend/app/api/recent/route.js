import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Url from '@/models/Url';

export async function GET() {
  try {
    await connectDB();
    const recent = await Url.find({})
      .sort({ createdAt: -1 })
      .limit(8)
      .select('originalUrl shortCode clickCount createdAt expiryDate isCustom');

    return NextResponse.json({ links: recent });
  } catch (error) {
    return NextResponse.json({ links: [], error: error.message }, { status: 500 });
  }
}
