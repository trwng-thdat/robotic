// 'use client';

// import { useEffect } from 'react';
// import { supabase } from '@/app/libs/supabase/supabaseClient';
// import { useRouter } from 'next/navigation';

// export default function CallbackPage() {
//   const router = useRouter();

//   useEffect(() => {
//     const handleAuth = async () => {
//       const { data, error } = await supabase.auth.getSession();

//       if (error || !data.session) {
//         console.error('Auth error', error);
//         return;
//       }

//       // console.log(data.session);
//       // user đã login xong
//       router.push('/');
//     };

//     handleAuth();
//   }, []);

//   return <p>Logging you in...</p>;
// }
