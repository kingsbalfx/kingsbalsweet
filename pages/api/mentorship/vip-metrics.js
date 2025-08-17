import { createClient } from '@supabase/supabase-js'
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)

export default async function handler(req, res){
  try{
    const { data: subs } = await supabase.from('profiles').select('id').neq('subscription_tier', 'basic')
    const { data: sessions } = await supabase.from('mentorship_sessions').select('id').eq('status','scheduled')
    const engagement_score = Math.round(Math.random()*100)
    res.json({ subscribers: subs?.length || 0, active_sessions: sessions?.length || 0, engagement_score })
  }catch(e){
    res.status(500).json({ error: e.message })
  }
}