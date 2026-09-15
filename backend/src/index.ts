// ─────────────────────────────────────────────────────────────
//  OrganChain Backend — Entry Point
// ─────────────────────────────────────────────────────────────
import 'dotenv/config';
import app from './app';

const PORT = process.env.PORT ?? 5000;

app.listen(PORT, () => {
  console.log(`\n🚀 OrganChain API running on http://localhost:${PORT}`);
  console.log(`   Environment : ${process.env.NODE_ENV ?? 'development'}`);
  console.log(`   Supabase    : ${process.env.SUPABASE_URL ?? '⚠️  NOT SET'}\n`);
});
