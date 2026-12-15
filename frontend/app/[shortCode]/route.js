import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Url from '@/models/Url';

export async function GET(request, { params }) {
  try {
    await connectDB();

    const { shortCode } = await params;

    // Do not intercept static or internal paths
    if (shortCode === 'favicon.ico' || shortCode === 'api' || shortCode === '_next') {
      return new NextResponse(null, { status: 404 });
    }

    const urlRecord = await Url.findOne({ shortCode });

    if (!urlRecord) {
      return NextResponse.json({ error: 'Short URL not found' }, { status: 404 });
    }

    const now = new Date();
    if (now > new Date(urlRecord.expiryDate)) {
      return NextResponse.json({ error: 'This short URL has expired' }, { status: 410 });
    }

    // Increment click count asynchronously
    await Url.findByIdAndUpdate(urlRecord._id, { $inc: { clickCount: 1 } });

    // Permanent/temporary redirect to target URL
    return NextResponse.redirect(new URL(urlRecord.originalUrl), 307);
  } catch (error) {
    console.error('Error redirecting short code:', error);
    return NextResponse.json(
      { error: 'Server error processing redirect' },
      { status: 500 }
    );
  }
}
