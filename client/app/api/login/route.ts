import { NextResponse } from 'next/server';

export const POST = async (request: Request) => {
  try {
    const { email, password } = await request.json();

    const serverUrl = process.env.SERVER_URL || 'http://localhost:4000';
    
    const res = await fetch(`${serverUrl}/authentication/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      return NextResponse.json(
        { success: false, message: errorData.message || 'Login failed' },
        { status: res.status }
      );
    }

    const data = await res.json();
    
    if (!data.accessToken) {
      return NextResponse.json(
        { success: false, message: 'No token received' },
        { status: 500 }
      );
    }

    const response = NextResponse.json({ success: true });

    response.cookies.set('accessToken', data.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 86400, // 1 day
    });

    return response;
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Lỗi đăng nhập';
    return NextResponse.json(
      { success: false, message: msg },
      { status: 500 }
    );
  }
};
