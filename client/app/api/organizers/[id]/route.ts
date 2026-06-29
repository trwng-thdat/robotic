import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export const DELETE = async (
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('accessToken')?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 },
      );
    }

    const { id } = await params;

    const res = await fetch(`${process.env.SERVER_URL}/organizers/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      return NextResponse.json(
        {
          success: false,
          message: errorData.message || 'Failed to delete organizer',
        },
        { status: res.status },
      );
    }

    return NextResponse.json({
      success: true,
      data: await res.json(),
    });
  } catch (error) {
    console.error('Delete organizer error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 },
    );
  }
};
