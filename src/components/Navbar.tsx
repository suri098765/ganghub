"use client";
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { supabase } from '../lib/supabase';
import { useEffect, useState } from 'react';

const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUserEmail(session?.user?.email || null);
    };
    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  // Logic: Show Home only if logged in OR if we are currently NOT on the landing page
  const shouldShowHome = userEmail || pathname !== '/';

  return (
    <nav className="bg-white shadow-sm border-b px-6 py-4 flex justify-between items-center">
      <Link href="/" className="text-2xl font-black text-blue-600 tracking-tighter">
        Gang Hub
      </Link>

      <div className="flex items-center gap-6">
        {/* Home button now hidden on front dashboard for guests */}
        {shouldShowHome && (
          <Link 
            href="/" 
            className={`font-bold ${pathname === '/' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
          >
            Home
          </Link>
        )}
        
        {/* Admin button - only for you */}
        {userEmail === 'sureshsurya05562@gmail.com' && (
          <Link 
            href="/admin" 
            className={`font-bold px-4 py-2 rounded-lg transition ${
              pathname === '/admin' 
              ? 'bg-blue-100 text-blue-600' 
              : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            Admin
          </Link>
        )}

        {userEmail ? (
          <button 
            onClick={handleLogout}
            className="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-bold hover:bg-red-100 transition"
          >
            Logout
          </button>
        ) : (
          <Link 
            href="/login" 
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;