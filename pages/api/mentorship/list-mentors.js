// server-side: list mentors with profile info
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)

export default async function handler(req, res){
  try{
    const { data, error } = await supabase.from('mentors').select('id, hourly_rate, availability, profiles: id (full_name, avatar_url, bio, skills)')
    if(error) return res.status(500).json({ error: error.message })
    res.json({ mentors: data })
  }catch(e){
    res.status(500).json({ error: e.message })
  }
}