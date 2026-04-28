// lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://glzhcirybnceoqiolawp.supabase.co';
const supabaseKey = 'sb_publishable_8PqSVQHlDpXYM42IWFY-VQ_sXHT8vS5';

export const supabase = createClient(supabaseUrl, supabaseKey);