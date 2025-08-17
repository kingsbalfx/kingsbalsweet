
import { useState } from 'react'

export default function Admin() {
  const [form, setForm] = useState({
    date: '',
    open: '',
    high: '',
    low: '',
    close: '',
    volume: ''
  })
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')

  const onChange = (k, v)=> setForm(s=>({...s, [k]: v}))

  async function submit(e){
    e.preventDefault()
    setBusy(true); setMsg('')
    try {
      const res = await fetch('/api/ohlc', {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({
          ...form,
          open: parseFloat(form.open),
          high: parseFloat(form.high),
          low: parseFloat(form.low),
          close: parseFloat(form.close),
          volume: form.volume ? parseInt(form.volume,10) : 0
        })
      })
      const j = await res.json()
      if (!res.ok) throw new Error(j.error || 'Failed')
      setMsg('Inserted!')
    } catch (err) {
      setMsg('Error: ' + err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div style={{maxWidth:600, margin:'2rem auto', padding:16}}>
      <h1>Admin · Add OHLC</h1>
      <form onSubmit={submit}>
        <label>Date/Time (ISO):</label>
        <input value={form.date} onChange={e=>onChange('date', e.target.value)} placeholder="2025-08-17T09:30:00Z" required />
        <label>Open:</label>
        <input value={form.open} onChange={e=>onChange('open', e.target.value)} type="number" step="0.0001" required />
        <label>High:</label>
        <input value={form.high} onChange={e=>onChange('high', e.target.value)} type="number" step="0.0001" required />
        <label>Low:</label>
        <input value={form.low} onChange={e=>onChange('low', e.target.value)} type="number" step="0.0001" required />
        <label>Close:</label>
        <input value={form.close} onChange={e=>onChange('close', e.target.value)} type="number" step="0.0001" required />
        <label>Volume:</label>
        <input value={form.volume} onChange={e=>onChange('volume', e.target.value)} type="number" step="1" />
        <button type="submit" disabled={busy}>{busy ? 'Saving…' : 'Add row'}</button>
      </form>
      {msg && <p style={{marginTop:12}}>{msg}</p>}
      <p style={{marginTop:24, opacity:.6}}>Tip: after adding a few rows, open <code>/chart</code> to see the candles.</p>
      <style jsx>{`
        input { display:block; width:100%; margin:6px 0 12px; padding:8px; }
        button { padding:8px 12px; }
      `}</style>
    </div>
  )
}
