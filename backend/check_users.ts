import dotenv from 'dotenv';
dotenv.config();
import { supabase } from './src/lib/supabase';

async function run() {
  const { data: { users }, error } = await supabase.auth.admin.listUsers();
  if (error) {
    console.error('Error listing users:', error);
  } else {
    console.log('Registered Auth Users:');
    users.forEach(u => {
      console.log(`- Email: ${u.email}, ID: ${u.id}, Metadata:`, u.user_metadata);
    });
  }
}

run();
