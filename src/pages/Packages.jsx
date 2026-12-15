import { packages } from '../data/packages'

const post = async (body) => {
  const res = await fetch('/api/payment', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error)
  return data
}

export default function Packages() {
  const choose = async (p) => {
    try {
      const order = await post({ name: p.name })
      new window.Razorpay({
        key: order.key,
        order_id: order.orderId,
        amount: order.amount,
        currency: 'INR',
        name: 'Soirée Studio',
        description: `${p.name} package`,
        theme: { color: '#0D0D0D' },
        handler: async (r) => {
          const { verified } = await post({
            action: 'verify',
            orderId: order.orderId,
            paymentId: r.razorpay_payment_id,
            signature: r.razorpay_signature,
          })
          alert(verified ? `${p.name} booked! 🎉` : 'Payment could not be verified')
        },
      }).open()
    } catch (e) {
      alert(e.message)
    }
  }

  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <h2 className="font-display text-4xl mb-8 text-center">Our <i>packages</i></h2>
      <div className="grid md:grid-cols-3 gap-6">
        {packages.map((p) => (
          <div key={p.name}
            className={`flex flex-col rounded-2xl p-6 border ${
              p.popular ? 'bg-almond text-charcoal border-almond' : 'border-almond/30'
            }`}>
            <p className="text-sm uppercase tracking-widest h-5">{p.popular ? 'Most loved' : ''}</p>
            <h3 className="font-display text-3xl mt-2">{p.name}</h3>
            <p className="font-display text-4xl my-4">₹{p.price.toLocaleString('en-IN')}</p>
            <ul className="space-y-2 mb-8 flex-1">
              {p.features.map((f) => <li key={f}>✦ {f}</li>)}
            </ul>
            <button onClick={() => choose(p)}
              className={`rounded-full py-3 font-semibold cursor-pointer ${
                p.popular ? 'bg-charcoal text-almond' : 'bg-almond text-charcoal'
              }`}>
              Choose {p.name}
            </button>
          </div>
        ))}
      </div>
    </main>
  )
}