import { handlePayment } from '../server/payment.js'

export default async function handler(req, res) {
  try {
    res.status(200).json(await handlePayment(req.body, process.env))
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
}