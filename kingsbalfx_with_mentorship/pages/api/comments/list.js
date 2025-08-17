import { createClient } from '@supabase/supabase-js'
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)

export default async function handler(req, res){
  const post_id = req.query.post_id
  if(!post_id) return res.status(400).json({ comments: [] })
  const { data, error } = await supabase.from('comments').select('*, profiles:author_id(full_name, avatar_url)').eq('post_id', post_id).order('created_at', {ascending:true})
  if(error) return res.status(500).json({ error: error.message })
  res.json({ comments: data })
}