import { supabase } from './libs/supabase/supabaseClient';

export default function Home() {
  const sessions = supabase.auth.getSession();
  if (sessions) {
    console.log(sessions);
  }

  return (
    <main>
      <h1 className="font-bold text-2xl">Hello World</h1>
    </main>
  );
}
