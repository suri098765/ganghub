"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
    };

    getSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <nav className="bg-white shadow-md p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo/Title */}
        <h1 className="text-2xl font-bold text-blue-600">
          <Link href="/">Gang Hub</Link>
        </h1>

        {/* Links & Auth Button */}
        <div className="flex items-center gap-6">
          
          {/* 1. HIDE THESE LINKS IF NOT LOGGED IN */}
          {user && (
            <>
              <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium">Home</Link>
              <Link href="/gallery" className="text-gray-600 hover:text-blue-600 font-medium">Gallery</Link>
              <Link href="/contact" className="text-gray-600 hover:text-blue-600 font-medium">Contact</Link>
            </>
          )}
          
          {/* 2. AUTH BUTTON LOGIC */}
          {user ? (
            <button 
              onClick={handleLogout}
              className="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-100 transition"
            >
              Logout
            </button>
          ) : (
            <Link 
              href="/login" 
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}