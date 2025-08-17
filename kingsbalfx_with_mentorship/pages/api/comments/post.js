import { createClient } from '@supabase/supabase-js'
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).end()
  const body = req.body
  const payload = { post_id: body.post_id, author_id: body.author_id, parent_id: body.parent_id || null, content: body.content }
  const { data, error } = await supabase.from('comments').insert([payload]).select().single()
  if(error) return res.status(500).json({ error: error.message })
  res.json({ comment: data })
}