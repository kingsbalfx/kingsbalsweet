import { createClient } from '@supabase/supabase-js'
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)

export default async function handler(req, res){
  // This endpoint should return the current user's profile.
  // For now it returns a sample profile when no auth is wired.
  const demo = { profile: { id: '00000000-0000-0000-0000-000000000000', full_name: 'Demo User', subscription_tier: 'vip', is_vip: true } }
  res.json(demo)
}