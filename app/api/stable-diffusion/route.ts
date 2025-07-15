import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const apiToken = process.env.HF_STABLE_DIFFUSION_TOKEN;
  if (!apiToken) {
    return NextResponse.json({ error: 'Hugging Face API token not set' }, { status: 500 });
  }

  let prompt: string;
  try {
    const body = await req.json();
    prompt = body.prompt;
    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  try {
    const response = await fetch('https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ inputs: prompt }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: error || 'Failed to generate image' }, { status: 500 });
    }

    const arrayBuffer = await response.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString('base64');
    // The API returns an image/png by default
    return NextResponse.json({ image: `data:image/png;base64,${base64}` });
  } catch (err) {
    return NextResponse.json({ error: 'Error contacting Hugging Face API' }, { status: 500 });
  }
} 