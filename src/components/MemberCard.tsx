import React from 'react';

interface MemberProps {
  name: string;
  role: string;
  photo: string; 
  contacts: {
    whatsapp: string;
    insta: string;
  };
  // 1. ADD THIS LINE: This allows the parent page to tell the card if it's online
  isOnline?: boolean; 
}

const MemberCard: React.FC<MemberProps> = ({ name, role, photo, contacts, isOnline }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 flex flex-col items-center">
      
      {/* 2. WRAP YOUR IMAGE IN THIS RELATIVE DIV */}
      <div className="relative inline-block mb-4">
        <img 
          src={`/images/${photo}`} 
          alt={name} 
          className="w-24 h-24 rounded-full object-cover border-2 border-gray-200" 
        />
        
        {/* 3. THIS IS THE LIVE INDICATOR CODE */}
        {isOnline && (
          <span className="absolute bottom-1 right-1 block h-5 w-5 rounded-full bg-green-500 border-2 border-white ring-2 ring-green-200 animate-pulse"></span>
        )}
      </div>
      
      <h2 className="text-xl font-bold text-gray-800">{name}</h2>
      <p className="text-gray-500 mb-4">{role}</p>
      
      <div className="flex gap-4">
        <a 
          href={contacts.whatsapp} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
        >
          WhatsApp
        </a>
        <a 
          href={contacts.insta} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition"
        >
          Instagram
        </a>
      </div>
    </div>
  );
};

export default MemberCard;