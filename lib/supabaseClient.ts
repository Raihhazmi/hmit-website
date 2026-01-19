import { createClient } from '@supabase/supabase-js'

// 1. Ambil URL dan Key dari file .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// 2. Pengecekan Keamanan (Opsional tapi bagus)
// Kalau kuncinya lupa diisi, kita kasih error di console biar sadar
if (!supabaseUrl || !supabaseKey) {
  throw new Error("Supabase URL atau Anon Key belum diisi di .env.local!")
}

// 3. Buat dan export client Supabase
// Client inilah yang nanti kita pakai buat ambil data (select, insert, dll)
export const supabase = createClient(supabaseUrl, supabaseKey)