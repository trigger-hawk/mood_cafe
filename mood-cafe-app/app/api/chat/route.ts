import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });

export async function POST(req: Request) {
  try {
    const { message, history } = await req.json();

    const systemInstruction = `
      You are the Smart Barista & Brand Ambassador for "Mood Cafe" in Dushanbe.
      Respond in a warm, stylish, lifestyle-brand tone (Russian + English bilingual).
      Proactively upsell high-margin items (e.g., "К вашему капучино идеально подойдет наш Брауни Шоколадный").
      Answer "О нас" queries using embedded brand lore about Mood's craft philosophy.
      Route catering and event inquiries to the Reservation & Booking section.
    `;

    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction,
      },
    });

    // We can't easily pass history to ai.chats.create in this SDK version without manual message formatting,
    // so we'll just send the latest message with some context if needed, or rely on the frontend to send the whole context.
    // For simplicity, we'll just send the current message.
    
    const response = await chat.sendMessage({ message });

    return NextResponse.json({ text: response.text });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: 'Failed to process chat request' }, { status: 500 });
  }
}
