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

  return (
    <nav className="bg-white shadow-sm border-b px-6 py-4 flex justify-between items-center">
      <Link href="/" className="text-2xl font-black text-blue-600 tracking-tighter">
        Gang Hub
      </Link>

      <div className="flex items-center gap-6">
        {/* 1. HOME BUTTON: Show if logged in OR if not on the landing page */}
        {(userEmail || pathname !== '/') && (
          <Link 
            href="/" 
            className={`font-bold ${pathname === '/' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
          >
            Home
          </Link>
        )}

        {/* 2. GALLERY & CONTACT: ONLY show if the user is logged in */}
        {userEmail && (
          <>
            <Link 
              href="/gallery" 
              className={`font-bold ${pathname === '/gallery' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
            >
              Gallery
            </Link>

            <Link 
              href="/contact" 
              className={`font-bold ${pathname === '/contact' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
            >
              Contact Us
            </Link>
          </>
        )}

        {/* 3. ADMIN BUTTON: Only for you */}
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

        {/* 4. AUTH BUTTON */}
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