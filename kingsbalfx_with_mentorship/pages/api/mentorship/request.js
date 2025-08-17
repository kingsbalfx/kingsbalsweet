import { createClient } from '@supabase/supabase-js'
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).end()
  const body = req.body
  const payload = {
    mentee_id: body.mentee_id || null,
    mentor_id: body.mentor_id || null,
    topic: body.topic || null,
    description: body.description || null,
    proposed_start: body.proposed_start || null
  }
  const { data, error } = await supabase.from('mentorship_requests').insert([payload]).select().single()
  if(error) return res.status(500).json({ error: error.message })
  res.json({ created: data })
}