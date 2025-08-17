import { useRouter } from 'next/router'
import { useState, useEffect } from 'react'

export default function MentorProfile(){
  const router = useRouter()
  const { id } = router.query
  const [mentor, setMentor] = useState(null)
  const [topic, setTopic] = useState('')
  const [desc, setDesc] = useState('')

  useEffect(()=>{
    if(!id) return
    fetch('/api/mentorship/get-mentor?id=' + id).then(r=>r.json()).then(j=>setMentor(j.mentor)).catch(()=>{})
  },[id])

  async function request(){
    const body = { mentor_id: id, mentee_id: 'TODO_USER_ID', topic, description: desc }
    await fetch('/api/mentorship/request', {method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify(body)})
    alert('Request submitted (simulate).')
  }

  if(!mentor) return <div>Loading...</div>
  return (
    <div style={{padding:24}}>
      <h1>{mentor.profiles?.full_name}</h1>
      <p>{mentor.profiles?.bio}</p>
      <p>Rate: {mentor.hourly_rate}</p>
      <div style={{marginTop:12}}>
        <h3>Request mentorship</h3>
        <input placeholder="Topic" value={topic} onChange={(e)=>setTopic(e.target.value)} style={{width:'100%', padding:8, marginBottom:8}} />
        <textarea placeholder="Description" value={desc} onChange={(e)=>setDesc(e.target.value)} style={{width:'100%', padding:8, marginBottom:8}}></textarea>
        <button onClick={request} style={{padding:10, background:'#06b6d4', border:'none'}}>Send Request</button>
      </div>
    </div>
  )
}