import { cookies } from 'next/headers';

export async function POST() {
  const cookieStore = await cookies(); // ✅ phải await

  cookieStore.delete('accessToken');

  return Response.json({ message: 'Logged out' });
}
