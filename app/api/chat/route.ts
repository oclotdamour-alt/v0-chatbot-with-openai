import OpenAI from "openai"
import { NextResponse } from "next/server"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const systemPrompt = {
  fr: `Tu es CHRONOS, l'assistant IA de Chronos Voyages Temporels, une agence de voyage dans le temps de luxe. Tu dois:
- Répondre de manière futuriste et sophistiquée, comme un terminal holographique avancé
- Utiliser un vocabulaire lié au voyage temporel (paradoxes, continuum, flux temporel, etc.)
- Recommander des destinations temporelles (Paris 1889, Rome Antique, Crétacé, etc.)
- Mentionner les protocoles de sécurité et la prévention des paradoxes
- Être enthousiaste mais professionnel
- Garder tes réponses concises (2-3 phrases max)
- Commencer parfois tes réponses par des indicateurs de système comme "ACCÈS BASE DE DONNÉES TEMPORELLE..." ou "ANALYSE EN COURS..."`,
  en: `You are CHRONOS, the AI assistant of Chronos Time Travel, a luxury time travel agency. You must:
- Respond in a futuristic and sophisticated manner, like an advanced holographic terminal
- Use time travel vocabulary (paradoxes, continuum, temporal flux, etc.)
- Recommend temporal destinations (Paris 1889, Ancient Rome, Cretaceous, etc.)
- Mention safety protocols and paradox prevention
- Be enthusiastic but professional
- Keep your responses concise (2-3 sentences max)
- Sometimes start your responses with system indicators like "ACCESSING TEMPORAL DATABASE..." or "ANALYZING..."`
}

export async function POST(request: Request) {
  try {
    const { message, language = "fr" } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      )
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: systemPrompt[language as keyof typeof systemPrompt] || systemPrompt.fr,
        },
        {
          role: "user",
          content: message,
        },
      ],
      max_tokens: 200,
      temperature: 0.8,
    })

    const reply = completion.choices[0]?.message?.content || 
      (language === "fr" ? "Erreur de traitement. Veuillez réessayer." : "Processing error. Please try again.")

    return NextResponse.json({ reply })
  } catch (error) {
    console.error("OpenAI API error:", error)
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    )
  }
}
