import dotenv from 'dotenv';
dotenv.config();
import { supabase } from './src/lib/supabase';

async function run() {
  const { data: matches, error } = await supabase
    .from('match_results')
    .select('*, donor:donors(*), recipient:recipients(*)');
  
  if (error) {
    console.error('Error querying matches:', error);
  } else {
    console.log('Match results in DB count:', matches?.length);
    console.log(JSON.stringify(matches, null, 2));
  }
}

run();
