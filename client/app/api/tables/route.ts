import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

const API_BASE = process.env.SERVER_URL || 'http://localhost:4000';

export async function GET() {
  try {
    const res = await fetch(`${API_BASE}/tables`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json().catch(() => null);

    if (!res.ok) {
      return NextResponse.json(
        { success: false, message: data?.message || 'Failed to get tables' },
        { status: res.status },
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Get tables error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('accessToken')?.value;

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

    if (typeof name !== 'string' || typeof html !== 'string') {
      return NextResponse.json(
        { success: false, message: 'Name and html are required' },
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
    backendFormData.append('name', name);
    backendFormData.append('html', html);
    backendFormData.append('pdf', pdf, pdf.name);

    const res = await fetch(`${API_BASE}/tables`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: backendFormData,
    });
    const data = await res.json().catch(() => null);

    if (!res.ok) {
      return NextResponse.json(
        { success: false, message: data?.message || 'Failed to create table' },
        { status: res.status },
      );
    }

    return NextResponse.json({ success: true, data }, { status: res.status });
  } catch (error) {
    console.error('Create table error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 },
    );
  }
}
