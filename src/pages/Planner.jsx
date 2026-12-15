import { useState, useRef, useEffect } from 'react'

const starters = [
  'Wedding in Delhi, 300 guests, ₹15 lakh',
  '21st birthday in Noida, 50 guests, ₹1 lakh',
  'College fest, 1000 people, ₹8 lakh',
]

export default function Planner() {
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Tell me about your event: type, date, city, guests and budget." },
  ])
  const [input, setInput] = useState('')
  const bottom = useRef(null)

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const [loading, setLoading] = useState(false)
  const send = async (text) => {
    if (!text.trim() || loading) return 
    const history = [...messages, { role: 'user', text }]
    setMessages(history)
    setInput('')
    setLoading(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(1).filter((m) => !m.error) }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
        setMessages([...history, { role: 'bot', text: data.reply }])
      } catch (e) {
        setMessages([...history, { role: 'bot', text: `Oops: ${e.message}`, error: true }])
      } finally {
        setLoading(false)
      }
    }

  return (
    <main className="max-w-3xl mx-auto px-6 py-8">
      <h2 className="font-display text-4xl mb-6">Plan your <i>event</i></h2>

      <div className="h-[55vh] overflow-y-auto flex flex-col gap-3 border border-almond/20 rounded-2xl p-4">
        {messages.map((msg, i) => (
          <p
            key={i}
            className={`max-w-[80%] px-4 py-3 rounded-2xl whitespace-pre-wrap ${
              msg.role === 'user'
                ? 'self-end bg-almond text-charcoal'
                : 'self-start border border-almond/30'
            }`}
          >
            {msg.text}
          </p>
        ))}
        {loading && <p className="opacity-60 italic">Planning your event...</p>}
        <div ref={bottom} />
      </div>

      <div className="flex flex-wrap gap-2 my-4">
        {starters.map((s) => (
          <button key={s} onClick={() => send(s)}
            className="text-sm border border-almond/30 rounded-full px-3 py-1 hover:bg-almond hover:text-charcoal cursor-pointer">
            {s}
          </button>
        ))}
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(input) }} className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe your dream event..."
          className="flex-1 bg-transparent border border-almond/40 rounded-full px-5 py-3 outline-none focus:border-almond"
        />
        <button className="bg-almond text-charcoal font-semibold rounded-full px-6 cursor-pointer">
          Send
        </button>
      </form>
    </main>
  )
}