const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const supabaseUrl = process.env.SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

async function run() {
  if (!supabaseUrl || !serviceKey) {
    console.error('Missing env vars');
    return;
  }
  const supabase = createClient(supabaseUrl, serviceKey);
  
  console.log('Querying public.profiles...');
  const { data: profiles } = await supabase.from('profiles').select('*');
  console.log('Profiles in DB:', JSON.stringify(profiles, null, 2));

  console.log('Querying public.recipients...');
  const { data: recipients, error } = await supabase.from('recipients').select('*');
  if (error) {
    console.error('Recipients error:', error);
  } else {
    console.log('Recipients in DB:', JSON.stringify(recipients, null, 2));
  }
}

run();
