
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const rows = await prisma.oHLC.findMany({
        orderBy: { date: 'asc' }
      })
      res.status(200).json(rows)
    } catch (e) {
      console.error(e)
      res.status(500).json({ error: 'Failed to fetch OHLC' })
    }
  } else if (req.method === 'POST') {
    try {
      const { date, open, high, low, close, volume } = req.body || {}
      if (!date || open==null || high==null || low==null || close==null) {
        return res.status(400).json({ error: 'Missing fields' })
      }
      const created = await prisma.oHLC.create({
        data: {
          date: new Date(date),
          open, high, low, close,
          volume: volume ?? 0n
        }
      })
      res.status(200).json(created)
    } catch (e) {
      console.error(e)
      res.status(500).json({ error: 'Failed to insert OHLC' })
    }
  } else {
    res.setHeader('Allow', ['GET','POST'])
    res.status(405).end()
  }
}
