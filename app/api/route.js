import { initDB } from '@/lib/db';

export async function register() {
  await initDB();
}
