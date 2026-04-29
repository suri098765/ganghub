"use client";

import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useRealtimePresence } from '../hooks/useRealtime';
import Navbar from '../components/Navbar';
import MemberCard from '../components/MemberCard';

const members = [
  { name: "Suresh", role: "Admin", photo: "suresh.jpg", contacts: { whatsapp: "#", insta: "#" } },
  { name: "Daddy", role: "Member", photo: "daddy.jpg", contacts: { whatsapp: "#", insta: "#" } },
  { name: "Raghu", role: "Member", photo: "raghu.jpg", contacts: { whatsapp: "#", insta: "#" } },
  // ... add your other members here
];

// Add some general gang photos here for the guest view
const publicPhotos = [
  "gang1.jpg", 
  "gang2.jpg", 
  "gang3.jpg",
  "gang4.jpg"
];

export default function Home() {
  const [currentUserName, setCurrentUserName] = useState<string | null>(null);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        const name = session.user.user_metadata?.full_name || session.user.email?.split('@')[0];
        setCurrentUserName(name);
      }
    };
    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setCurrentUserName(session ? (session.user.user_metadata?.full_name || session.user.email?.split('@')[0]) : null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const onlineMembers = useRealtimePresence(currentUserName || "Guest");

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-7xl mx-auto py-12 px-4">
        
        {/* HEADER SECTION */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">The Gang Hub</h1>
          {currentUserName ? (
            <p className="text-green-600 font-bold flex items-center justify-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              Welcome back, {currentUserName}!
            </p>
          ) : (
            <p className="text-gray-500 text-lg">A private space for the buddies. Login to access the dashboard.</p>
          )}
        </div>

        {/* CONDITIONAL CONTENT */}
        {currentUserName ? (
          /* LOGGED IN VIEW: Show Member Cards */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {members.map((member) => (
              <MemberCard 
                key={member.name} 
                {...member}
                isOnline={onlineMembers.includes(member.name)} 
              />
            ))}
          </div>
        ) : (
          /* GUEST VIEW: Show Photo Gallery */
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {publicPhotos.map((photo, index) => (
                <div key={index} className="overflow-hidden rounded-2xl shadow-lg aspect-video bg-gray-200">
                   <img 
                    src={`/images/${photo}`} 
                    alt="Gang Moment" 
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                    onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/600x400?text=Gang+Moment")}
                   />
                </div>
              ))}
            </div>
            <div className="bg-blue-600 rounded-3xl p-10 text-center text-white shadow-2xl">
                <h2 className="text-2xl font-bold mb-4">Are you part of the gang?</h2>
                <p className="mb-6 opacity-90">Sign in to see who is online and access contact details.</p>
                <a href="/login" className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition inline-block">
                  Access Dashboard
                </a>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}