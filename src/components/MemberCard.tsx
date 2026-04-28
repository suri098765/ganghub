import React from 'react';

interface MemberProps {
  name: string;
  role: string;
  photo: string; // This should be the filename, e.g., "suresh.jpg"
  contacts: {
    whatsapp: string;
    insta: string;
  };
}

const MemberCard: React.FC<MemberProps> = ({ name, role, photo, contacts }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 flex flex-col items-center">
      {/* Note: We use backticks (`` ` ``) here to dynamically insert the filename 
         Next.js looks for this in your /public/images folder automatically.
      */}
      <img 
        src={`/images/${photo}`} 
        alt={name} 
        className="w-24 h-24 rounded-full object-cover mb-4 border-2 border-gray-200" 
      />
      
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