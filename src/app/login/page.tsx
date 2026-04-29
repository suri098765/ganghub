"use client";
import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // 1. CHECK THE WHITELIST FIRST
    const { data: allowedMember, error: dbError } = await supabase
      .from('whitelist')
      .select('name')
      .eq('email', email)
      .single();

    if (dbError || !allowedMember) {
      alert("⛔ Access Denied: Your email is not on the official Gang list.");
      setLoading(false);
      return;
    }

    if (isSignUp) {
      // 2. ATTEMPT SIGNUP
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: allowedMember.name } } 
      });

      // 3. SMART FIX FOR RE-SIGNUP
      if (error) {
        // If they already exist but aren't confirmed, trigger an auto-resend
        if (error.message.includes("already registered") || error.status === 422) {
          const { error: resendError } = await supabase.auth.resend({
            type: 'signup',
            email: email,
          });

          if (resendError) {
            alert(`Account exists: ${resendError.message}`);
          } else {
            alert("Account already exists! We've sent a fresh confirmation link to your email.");
          }
        } else {
          alert(error.message);
        }
      } else {
        alert("Success! Check your email to confirm your account.");
      }
    } else {
      // 4. LOGIN LOGIC (stays the same)
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) alert(error.message);
      else router.push('/');
    }
    setLoading(false);
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-50 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <h2 className="text-3xl font-extrabold mb-2 text-center text-gray-900">
          {isSignUp ? "Join the Gang" : "Welcome Back"}
        </h2>
        <p className="text-gray-500 text-center mb-8">Access the Gang Hub Dashboard</p>

        <form onSubmit={handleAuth} className="space-y-4">
          <input 
            type="email" 
            placeholder="Email Address" 
            required
            onChange={(e) => setEmail(e.target.value)} 
            className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" 
          />
          <input 
            type="password" 
            placeholder="Password" 
            required
            onChange={(e) => setPassword(e.target.value)} 
            className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" 
          />
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
          >
            {loading ? "Please wait..." : (isSignUp ? "Create Account" : "Sign In")}
          </button>
        </form>

        <button 
          onClick={() => setIsSignUp(!isSignUp)}
          className="w-full mt-6 text-gray-500 hover:text-blue-600 text-sm font-medium transition"
        >
          {isSignUp ? "Already have an account? Sign In" : "New here? Create an account"}
        </button>
      </div>
    </div>
  );
}