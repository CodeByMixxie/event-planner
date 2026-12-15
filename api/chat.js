import { getPlan } from '../server/planner.js'

export default async function handler(req, res) {
  try {
    const reply = await getPlan(req.body.messages, process.env.GEMINI_API_KEY)
    res.status(200).json({ reply })
  } catch (e) {
    console.error(e)
    res.status(500).json({ error: e.message })
  }
}