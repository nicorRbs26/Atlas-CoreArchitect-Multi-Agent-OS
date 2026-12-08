import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { systemPrompt, prompt, model, temperature } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const selectedModel = model || 'gemini-2.5-flash';
    const temp = typeof temperature === 'number' ? temperature : 0.3;

    const fullContents = systemPrompt
      ? `[System Instructions / Agent Persona]:\n${systemPrompt}\n\n[User Task / Input]:\n${prompt}`
      : prompt;

    const response = await ai.models.generateContent({
      model: selectedModel,
      contents: fullContents,
      config: {
        temperature: temp,
      },
    });

    return NextResponse.json({
      text: response.text || 'No response generated from agent.',
    });
  } catch (error: any) {
    console.error('Gemini Agent API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate agent response' },
      { status: 500 }
    );
  }
}
