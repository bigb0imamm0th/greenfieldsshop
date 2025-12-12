import { NextResponse } from 'next/server';
import { createUploadSignature } from '@/lib/cloudinary';

export async function POST(request) {
  try {
    const body = await request.json();
    const payload = createUploadSignature({ 
      publicId: body.publicId,
      folder: body.folder || 'greenfields'
    });
    return NextResponse.json({ ...payload, publicId: body.publicId });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

