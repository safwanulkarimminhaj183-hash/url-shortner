import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Url from '@/models/Url';

export async function GET(request, { params }) {
  try {
    await connectDB();
    const { shortCode } = await params;

    const urlRecord = await Url.findOne({ shortCode });
    if (!urlRecord) {
      return NextResponse.json({ error: 'Short URL not found' }, { status: 404 });
    }

    return NextResponse.json({
      originalUrl: urlRecord.originalUrl,
      shortCode: urlRecord.shortCode,
      clickCount: urlRecord.clickCount,
      createdAt: urlRecord.createdAt,
      expiryDate: urlRecord.expiryDate,
      isCustom: urlRecord.isCustom,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}
