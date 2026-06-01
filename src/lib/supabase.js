import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://gztlrceqvazrwdacjeug.supabase.co'
const supabaseKey = 'sb_publishable_kKg_xbGalcbTctdKW5hnLA_DdhkwsA0'

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)