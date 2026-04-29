import React from 'react';

interface MemberProps {
  name: string;
  role: string;
  photo: string; 
  contacts: {
    whatsapp: string;
    insta: string;
  };
  isOnline?: boolean; 
}

const MemberCard: React.FC<MemberProps> = ({ name, role, photo, contacts, isOnline }) => {
  // Logic to handle both local images (suresh.jpg) and full URLs from the database
  const imageSrc = photo.startsWith('http') ? photo : `/images/${photo}`;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 flex flex-col items-center transition-transform hover:scale-105">
      
      {/* Profile Image with Live Status */}
      <div className="relative inline-block mb-4">
        <img 
          src={imageSrc} 
          alt={name} 
          className="w-24 h-24 rounded-full object-cover border-2 border-gray-200" 
          onError={(e) => {
            // Fallback if an image is missing
            e.currentTarget.src = "https://via.placeholder.com/150?text=Gang";
          }}
        />
        
        {/* The Live Indicator Dot */}
        {isOnline && (
          <span className="absolute bottom-1 right-1 block h-5 w-5 rounded-full bg-green-500 border-2 border-white ring-2 ring-green-200 animate-pulse"></span>
        )}
      </div>
      
      <h2 className="text-xl font-bold text-gray-800">{name}</h2>
      <p className="text-gray-500 mb-4">{role}</p>
      
      {/* Contact Buttons */}
      <div className="flex gap-4">
        {contacts.whatsapp && (
          <a 
            href={contacts.whatsapp} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition flex items-center gap-2"
          >
            WhatsApp
          </a>
        )}
        
        {contacts.insta && (
          <a 
            href={contacts.insta} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition flex items-center gap-2"
          >
            Instagram
          </a>
        )}
      </div>
    </div>
  );
};

export default MemberCard;