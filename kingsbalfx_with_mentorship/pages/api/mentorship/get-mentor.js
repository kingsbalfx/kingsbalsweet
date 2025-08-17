import { createClient } from '@supabase/supabase-js'
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)

export default async function handler(req, res){
  const id = req.query.id
  if(!id) return res.status(400).json({error:'missing id'})
  const { data, error } = await supabase.from('mentors').select('*, profiles(*)').eq('id', id).single()
  if(error) return res.status(500).json({error:error.message})
  res.json({ mentor: data })
}