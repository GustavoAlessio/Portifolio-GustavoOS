import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API Key do Google Gemini não configurada no servidor (.env.local).' },
        { status: 500 }
      );
    }

    // Convert messages to Gemini format
    const geminiMessages = body.messages.map((m: any) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: body.system }]
        },
        contents: geminiMessages,
        generationConfig: {
          maxOutputTokens: 1000,
        }
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Gemini API error:', errorData);
      return NextResponse.json(
        { error: `Erro na API do Google Gemini: ${response.statusText}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    
    // Extract response from Gemini payload
    const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!replyText) {
      return NextResponse.json(
        { error: 'Resposta vazia ou formato inválido retornado pela API do Gemini.' },
        { status: 500 }
      );
    }

    // Return in the format expected by the frontend (mimicking Anthropic's response structure or just a simple format)
    // The frontend currently expects: data.content[0].text
    return NextResponse.json({
      content: [{ text: replyText }]
    });
  } catch (error) {
    console.error('Error in /api/chat:', error);
    return NextResponse.json(
      { error: 'Internal Server Error ao conectar com a IA.' },
      { status: 500 }
    );
  }
}
