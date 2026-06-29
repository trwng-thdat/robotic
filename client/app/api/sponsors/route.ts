import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export const GET = async () => {
  try {
    const res = await fetch(`${process.env.SERVER_URL}/sponsors`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      return NextResponse.json(
        {
          success: false,
          message: errorData.message || 'Failed to get sponsors',
        },
        { status: res.status },
      );
    }

    return NextResponse.json({
      success: true,
      data: await res.json(),
    });
  } catch (error) {
    console.error('Get sponsors error:', error);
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
    const logo = formData.get('logo') as File | null;
    const name = formData.get('name');

    if (!logo) {
      return NextResponse.json(
        { success: false, message: 'Logo image is required' },
        { status: 400 },
      );
    }

    if (!name) {
      return NextResponse.json(
        { success: false, message: 'Name is required' },
        { status: 400 },
      );
    }

    const backendFormData = new FormData();
    const bytes = await logo.arrayBuffer();
    backendFormData.append('logo', new Blob([bytes], { type: logo.type }), logo.name);
    backendFormData.append('name', String(name));

    const description = formData.get('description');
    if (description) {
      backendFormData.append('description', String(description));
    }

    const tier = formData.get('tier');
    if (tier) {
      backendFormData.append('tier', String(tier));
    }

    const websiteUrl = formData.get('website_url');
    if (websiteUrl) {
      backendFormData.append('website_url', String(websiteUrl));
    }

    const displayOrder = formData.get('display_order');
    if (displayOrder) {
      backendFormData.append('display_order', String(displayOrder));
    }

    const res = await fetch(`${process.env.SERVER_URL}/sponsors`, {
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
          message: errorData.message || 'Create sponsor failed',
        },
        { status: res.status },
      );
    }

    return NextResponse.json({
      success: true,
      data: await res.json(),
    });
  } catch (error) {
    console.error('Create sponsor error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 },
    );
  }
};
