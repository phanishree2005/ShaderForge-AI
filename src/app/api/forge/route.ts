import { NextRequest, NextResponse } from 'next/server';
import { Groq } from 'groq-sdk';
import { AI_CONFIG } from '@/config/ai';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { prompt, currentCode, mode } = await req.json();

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ 
        error: "GROQ_API_KEY is not configured. Please add it to your environment variables." 
      }, { status: 500 });
    }

    let systemPrompt = AI_CONFIG.systemPrompts.generate;

    if (mode === 'optimize') {
      systemPrompt += `\n${AI_CONFIG.systemPrompts.optimize}`;
    } else if (mode === 'explain') {
      systemPrompt = AI_CONFIG.systemPrompts.explain;
    }

    const completion = await groq.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        { 
          role: 'user', 
          content: mode === 'generate' 
            ? `Create a shader based on this prompt: ${prompt}` 
            : `Original code: \n${currentCode}\n\nTask: ${prompt || mode}`
        },
      ],
      model: AI_CONFIG.model,
      temperature: AI_CONFIG.temperature,
      max_tokens: AI_CONFIG.maxTokens,
    });

    const response = completion.choices[0]?.message?.content || "";
    
    // Extract GLSL code if it's wrapped in markdown
    const codeMatch = response.match(/```(?:glsl|cpp|c)?\n?([\s\S]*?)```/) || [null, response];
    const finalCode = codeMatch[1].trim();

    return NextResponse.json({ result: finalCode });
  } catch (error: any) {
    console.error("AI Generation Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
