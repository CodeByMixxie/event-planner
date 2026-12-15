import { venues, performers } from '../src/data/catalog.js'

const system = `You are a friendly event planner in India.
Use ONLY these venues and performers. Never invent names or prices.
Venues: ${JSON.stringify(venues)}
Performers: ${JSON.stringify(performers)}
If event type, date, city, guests or budget is missing, ask for it.
Then give: event, date, venue, banquet menu, run of show, affordable performers, cost breakdown and total.
Total = venue rent + (perPlate x guests) + performer fees. Stay within budget, or say it isn't possible.
Say that date availability still needs confirming.
Reply in short plain text, no markdown.`

export async function getPlan(messages, key) {
  const res = await fetch(
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: messages.map((m) => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.text }],
        })),
      }),
    }
  )
  const data = await res.json()
  if (!res.ok) throw new Error(data.error?.message || 'Gemini request failed')
  return data.candidates[0].content.parts.map((p) => p.text || '').join('')
}