import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export const GET = async () => {
  try {
    const res = await fetch(`${process.env.SERVER_URL}/album`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      return NextResponse.json(
        {
          success: false,
          message: errorData.message || 'Failed to get album photos',
        },
        { status: res.status },
      );
    }

    return NextResponse.json({
      success: true,
      data: await res.json(),
    });
  } catch (error) {
    console.error('Get album photos error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 },
    );
  }
};

export const POST = async (request: Request) => {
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
    const files = formData.getAll('images').filter(Boolean) as File[];

    if (!files.length) {
      return NextResponse.json(
        { success: false, message: 'No files provided' },
        { status: 400 },
      );
    }

    const backendFormData = new FormData();

    for (const file of files) {
      const bytes = await file.arrayBuffer();
      const blob = new Blob([bytes], { type: file.type });
      backendFormData.append('images', blob, file.name);
    }

    const res = await fetch(`${process.env.SERVER_URL}/album/upload`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: backendFormData,
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      return NextResponse.json(
        {
          success: false,
          message: errorData.message || 'Upload failed',
        },
        { status: res.status },
      );
    }

    const data = await res.json();

    return NextResponse.json({
      success: true,
      data: data.photos,
      message: data.message,
    });
  } catch (error) {
    console.error('Album upload error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 },
    );
  }
};
