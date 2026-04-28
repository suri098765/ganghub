// src/app/page.tsx
import MemberCard from '../components/MemberCard';
import membersData from './data/members.json';

export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">The Gang Hub</h1>
      
      {/* This is your Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {membersData.map((member: any) => (
          <MemberCard 
            key={member.id}
            name={member.name}
            role={member.role}
            photo={member.photo}
            contacts={member.contacts}
          />
        ))}
      </div>
    </main>
  );
}