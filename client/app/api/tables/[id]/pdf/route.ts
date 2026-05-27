import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

const API_BASE = process.env.SERVER_URL || 'http://localhost:4000';

async function getToken() {
  const cookieStore = await cookies();
  return cookieStore.get('accessToken')?.value;
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const token = await getToken();
    const { id } = await params;

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 },
      );
    }

    const formData = await request.formData();
    const name = formData.get('name');
    const html = formData.get('html');
    const pdf = formData.get('pdf');

    if (typeof html !== 'string') {
      return NextResponse.json(
        { success: false, message: 'HTML content is required' },
        { status: 400 },
      );
    }

    if (!(pdf instanceof File)) {
      return NextResponse.json(
        { success: false, message: 'PDF file is required' },
        { status: 400 },
      );
    }

    const backendFormData = new FormData();
    backendFormData.append('html', html);
    backendFormData.append('pdf', pdf, pdf.name);

    if (typeof name === 'string') {
      backendFormData.append('name', name);
    }

    const res = await fetch(`${API_BASE}/tables/${id}/pdf`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: backendFormData,
    });
    const data = await res.json().catch(() => null);

    if (!res.ok) {
      return NextResponse.json(
        { success: false, message: data?.message || 'PDF upload failed' },
        { status: res.status },
      );
    }

    return NextResponse.json({ success: true, data }, { status: res.status });
  } catch (error) {
    console.error('Table PDF upload error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const token = await getToken();
    const { id } = await params;

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 },
      );
    }

    const res = await fetch(`${API_BASE}/tables/${id}/pdf`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json().catch(() => null);

    if (!res.ok) {
      return NextResponse.json(
        { success: false, message: data?.message || 'PDF remove failed' },
        { status: res.status },
      );
    }

    return NextResponse.json({ success: true, data }, { status: res.status });
  } catch (error) {
    console.error('Table PDF remove error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 },
    );
  }
}
