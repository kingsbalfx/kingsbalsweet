
import Link from 'next/link'

export default function Home() {
  return (
    <main style={{maxWidth:800, margin:'3rem auto', padding:16}}>
      <h1>KingsbalFX</h1>
      <p>Production-ready Next.js + Prisma (Postgres) + Chart.js v4 Candlestick.</p>
      <ul>
        <li><Link href="/admin">Admin: Add OHLC</Link></li>
        <li><Link href="/chart">Audience: View Chart</Link></li>
      </ul>
      <p style={{opacity:.7, marginTop:24}}>Set DATABASE_URL in Vercel, then deploy.</p>
    </main>
  )
}
