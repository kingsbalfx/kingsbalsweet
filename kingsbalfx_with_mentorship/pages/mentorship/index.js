import MentorList from '../../components/MentorList'
import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
const VipChart = dynamic(()=>import('../../components/VipChart'), { ssr:false })

export default function MentorshipPage(){
  const [profile, setProfile] = useState(null)
  useEffect(()=>{
    fetch('/api/me').then(r=>r.json()).then(j=>setProfile(j.profile)).catch(()=>{})
  },[])
  return (
    <div style={{padding:24}}>
      <h1>Mentorship</h1>
      <MentorList />
      <div style={{marginTop:24}}>
        { profile?.subscription_tier === 'vip' ? <VipChart /> : <p>VIP analytics available for VIP subscribers only.</p> }
      </div>
    </div>
  )
}