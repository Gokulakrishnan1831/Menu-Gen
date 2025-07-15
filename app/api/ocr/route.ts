import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const apiKey = process.env.OCR_SPACE_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'OCR API key not set' }, { status: 500 });
  }

  const formData = await req.formData();
  const image = formData.get('image');

  if (!image || typeof image === 'string') {
    return NextResponse.json({ error: 'No image uploaded' }, { status: 400 });
  }

  const buffer = Buffer.from(await image.arrayBuffer());
  const fetchRes = await fetch('https://api.ocr.space/parse/image', {
    method: 'POST',
    headers: {
      apikey: apiKey,
    },
    body: (() => {
      const fd = new FormData();
      fd.append('file', new Blob([buffer]), image.name);
      fd.append('language', 'eng');
      fd.append('isOverlayRequired', 'false');
      return fd;
    })(),
  });

  const ocrResult = await fetchRes.json();
  if (ocrResult.IsErroredOnProcessing) {
    return NextResponse.json({ error: ocrResult.ErrorMessage || 'OCR failed' }, { status: 500 });
  }

  const text = ocrResult.ParsedResults?.[0]?.ParsedText || '';
  return NextResponse.json({ text });
} 