import crypto from 'node:crypto'
import { packages } from '../src/data/packages.js'

export async function handlePayment(body, env) {
  const { RAZORPAY_KEY_ID: id, RAZORPAY_KEY_SECRET: secret } = env

  if (body.action === 'verify') {
    const expected = crypto.createHmac('sha256', secret)
      .update(`${body.orderId}|${body.paymentId}`)
      .digest('hex')
    return { verified: expected === body.signature }
  }

  const pack = packages.find((p) => p.name === body.name)
  if (!pack) throw new Error('Unknown package')

  const res = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64'),
    },
    body: JSON.stringify({ amount: pack.price * 100, currency: 'INR' }),
  })
  const order = await res.json()
  if (!res.ok) throw new Error(order.error?.description || 'Order failed')
  return { key: id, orderId: order.id, amount: order.amount }
}