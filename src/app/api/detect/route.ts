import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('image');

    if (!file) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    // For demo mode, return a simulated result
    const simulatedResults = [
      { label: "healthy" },
      { label: "rust" },
      { label: "blight" },
      { label: "scab" },
    ];

    // Random result for demo
    const randomResult = simulatedResults[Math.floor(Math.random() * simulatedResults.length)];

    return NextResponse.json({
      label: randomResult.label,
      confidence: 0.85 + Math.random() * 0.1,
      success: true
    });

  } catch (error) {
    console.error('Detection error:', error);
    return NextResponse.json(
      { error: 'Failed to process image', success: false },
      { status: 500 }
    );
  }
}


