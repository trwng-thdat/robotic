import { NextResponse } from 'next/server';

export const POST = async (request: Request) => {
  try {
    const { registeringEmail, phoneNumber } = await request.json();

    console.log('API nextjs received data:', { registeringEmail, phoneNumber });
    // const res = await fetch(`${process.env.SERVER_URL}/email/contact`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({ registeringEmail, phoneNumber }),
    // });
    // console.log('API nextjs received response from server:', res);

    // if (!res.ok) {
    //   let message = 'Lỗi gửi email';
    //   try {
    //     const errorBody = await res.json();
    //     if (errorBody?.message) {
    //       message =
    //         typeof errorBody.message === 'string'
    //           ? errorBody.message
    //           : JSON.stringify(errorBody.message);
    //     }
    //   } catch {
    //     // Ignore JSON parsing errors and keep fallback message.
    //   }
    //   return NextResponse.json(
    //     { success: false, message },
    //     { status: res.status }
    //   );
    // }

    const response = NextResponse.json({ success: true });

    return response;
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Lỗi gửi email';
    return NextResponse.json({ success: false, message: msg }, { status: 500 });
  }
};
