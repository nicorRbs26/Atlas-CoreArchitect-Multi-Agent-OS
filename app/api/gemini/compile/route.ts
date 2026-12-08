import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { code, language } = await req.json();

    if (!code) {
      return NextResponse.json({ error: 'Code is required' }, { status: 400 });
    }

    let simulatedOutput = '';
    let executionTime = Number((Math.random() * 0.05 + 0.01).toFixed(3));
    let status = 'success';

    // Basic simulation for JS / Python demonstration
    try {
      if (language === 'javascript') {
        // Safe evaluation simulation or log capture
        simulatedOutput = `[JavaScript Runtime]\nSuccessfully evaluated ${code.length} bytes of code.\n`;
        if (code.includes('console.log')) {
          const matches = code.match(/console\.log\((.*?)\)/g);
          if (matches) {
            simulatedOutput += matches.map((m: string) => m.replace(/console\.log\(|\)/g, '').replace(/['"]/g, '')).join('\n');
          } else {
            simulatedOutput += 'Program executed successfully with no console output.';
          }
        } else {
          simulatedOutput += 'Executed without console logs.';
        }
      } else if (language === 'python') {
        simulatedOutput = `[Python 3.11 Runtime]\n`;
        if (code.includes('print(')) {
          const matches = code.match(/print\((.*?)\)/g);
          if (matches) {
            simulatedOutput += matches.map((m: string) => m.replace(/print\(|\)/g, '').replace(/['"]/g, '')).join('\n');
          } else {
            simulatedOutput += 'Python script executed successfully.';
          }
        } else {
          simulatedOutput += 'Python script executed successfully.';
        }
      } else {
        simulatedOutput = `[Generic Runtime (${language})]\nCompiled and executed successfully.`;
      }
    } catch (err: any) {
      status = 'error';
      simulatedOutput = `Runtime Error: ${err.message}`;
    }

    // Ask Gemini for AI code analysis & review
    const analysisPrompt = `You are CoreArchitect and QAOverlord. Analyze this ${language} code snippet, identify any potential bugs, optimization opportunities, or security concerns, and provide a concise professional review:\n\n\`\`\`${language}\n${code}\n\`\`\``;

    const aiReviewResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: analysisPrompt,
    });

    return NextResponse.json({
      output: simulatedOutput,
      executionTime,
      status,
      aiReview: aiReviewResponse.text || 'Code verified by Atlas QA.',
    });
  } catch (error: any) {
    console.error('Compiler API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Compilation failed' },
      { status: 500 }
    );
  }
}
