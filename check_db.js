const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, 'backend', '.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

async function run() {
  if (!supabaseUrl || !serviceKey) {
    console.error('Missing env vars');
    return;
  }
  const supabase = createClient(supabaseUrl, serviceKey);
  
  console.log('Querying public.profiles...');
  const { data: profiles, error: pError } = await supabase.from('profiles').select('*');
  if (pError) {
    console.error('Profiles error:', pError);
  } else {
    console.log('Profiles in DB:', JSON.stringify(profiles, null, 2));
  }
}

run();
