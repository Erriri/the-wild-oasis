import { createClient } from '@supabase/supabase-js';

export const supabaseUrl = 'https://umvhkgtcopgicsygvzss.supabase.co';
const supabaseKey = 'sb_publishable_y6AJe-A1Cc_GzoUr-VsPKw_LkSuLTmQ';
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;