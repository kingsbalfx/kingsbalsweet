
import dynamic from 'next/dynamic'
const CandlestickChart = dynamic(() => import('../components/CandlestickChart'), { ssr: false })

export default function ChartPage(){
  return (
    <div style={{maxWidth:1024, margin:'1.5rem auto', padding:'0 12px'}}>
      <h1 style={{textAlign:'center'}}>Live Candlestick (Postgres)</h1>
      <CandlestickChart />
      <p style={{textAlign:'center', opacity:.6}}>Source: /api/ohlc</p>
    </div>
  )
}
