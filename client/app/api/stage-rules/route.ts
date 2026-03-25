import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export async function GET() {
  const res = await fetch(`${API_BASE}/stage-rules`);
  return NextResponse.json(await res.json());
}

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get('accessToken')?.value;

  if (!token) {
    return NextResponse.json(
      { success: false, message: 'Bạn chưa đăng nhập. Vui lòng đăng nhập lại.' },
      { status: 401 }
    );
  }

  const body = await request.json();

  const res = await fetch(`${API_BASE}/stage-rules`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  return NextResponse.json(await res.json(), { status: res.status });
}
