import { NextResponse } from 'next/server';

export const POST = async (request: Request) => {
  try {
    const { email, password } = await request.json();

    const res = await fetch(`${process.env.SERVER_URL}/authentication/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      return NextResponse.json({ success: false }, { status: res.status });
    }

    const data = await res.json();
    const response = NextResponse.json({ success: true });

    response.cookies.set('accessToken', data.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    });

    return response;
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Lỗi đăng nhập';
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
};
