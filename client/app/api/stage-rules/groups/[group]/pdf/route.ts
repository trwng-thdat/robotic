import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

async function getToken() {
  const cookieStore = await cookies();
  return cookieStore.get('accessToken')?.value || '';
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ group: string }> }
) {
  const { group } = await params;
  const token = await getToken();

  if (!token) {
    return NextResponse.json(
      { success: false, message: 'Bạn chưa đăng nhập. Vui lòng đăng nhập lại.' },
      { status: 401 }
    );
  }

  const formData = await request.formData();
  const res = await fetch(`${API_BASE}/stage-rules/groups/${group}/pdf`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  return NextResponse.json(await res.json(), { status: res.status });
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ group: string }> }
) {
  const { group } = await params;
  const token = await getToken();

  if (!token) {
    return NextResponse.json(
      { success: false, message: 'Bạn chưa đăng nhập. Vui lòng đăng nhập lại.' },
      { status: 401 }
    );
  }

  const res = await fetch(`${API_BASE}/stage-rules/groups/${group}/pdf`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return NextResponse.json(await res.json(), { status: res.status });
}
