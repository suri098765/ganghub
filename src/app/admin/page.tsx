"use client";
import { useState, useEffect, useRef } from 'react';
import { supabase } from '../../lib/supabase';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [insta, setInsta] = useState('');
  const [members, setMembers] = useState<any[]>([]); // To store current members
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const checkAdmin = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user.email !== 'sureshsurya05562@gmail.com') {
        router.push('/'); 
      } else {
        setIsAdmin(true);
        fetchMembers(); // Load list if admin
      }
    };
    checkAdmin();
  }, [router]);

  const fetchMembers = async () => {
    const { data } = await supabase.from('members').select('*').order('name');
    if (data) setMembers(data);
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const addMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile) return alert("Please select a photo!");
    setLoading(true);
    
    try {
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage.from('profiles').upload(fileName, imageFile);
      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage.from('profiles').getPublicUrl(fileName);

      const { error: dbError } = await supabase.from('members').insert([
        { name, whatsapp_url: phone.replace(/\D/g, ''), insta_url: insta, photo_url: publicUrl, role: 'Member' }
      ]);

      if (dbError) throw dbError;

      alert("Member added!");
      setName(''); setPhone(''); setInsta(''); setImageFile(null); setPreviewUrl(null);
      fetchMembers(); // Refresh list
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteMember = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to remove ${name}?`)) {
      const { error } = await supabase.from('members').delete().eq('id', id);
      if (error) alert(error.message);
      else fetchMembers(); // Refresh list
    }
  };

  if (!isAdmin) return <div className="p-20 text-center font-bold">Verifying Admin Access...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* LEFT: Add Member Form */}
        <div className="bg-white p-8 rounded-3xl shadow-xl h-fit">
          <h1 className="text-2xl font-black mb-6">Add New Member</h1>
          <form onSubmit={addMember} className="space-y-4">
            <div className="flex flex-col items-center mb-4">
              <div onClick={() => fileInputRef.current?.click()} className="w-24 h-24 rounded-full border-4 border-dashed border-gray-300 flex items-center justify-center cursor-pointer overflow-hidden bg-gray-50">
                {previewUrl ? <img src={previewUrl} className="w-full h-full object-cover" /> : <span className="text-gray-400 text-xs font-bold">PHOTO</span>}
              </div>
              <input type="file" ref={fileInputRef} onChange={handleImageSelect} className="hidden" accept="image/*" />
            </div>
            <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} className="w-full p-3 border rounded-xl" required />
            <input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} className="w-full p-3 border rounded-xl" required />
            <input placeholder="Insta URL" value={insta} onChange={e => setInsta(e.target.value)} className="w-full p-3 border rounded-xl" required />
            <button disabled={loading} className="w-full bg-black text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition">
              {loading ? "Saving..." : "Add Member"}
            </button>
          </form>
        </div>

        {/* RIGHT: Manage/Delete Members */}
        <div className="bg-white p-8 rounded-3xl shadow-xl">
          <h2 className="text-2xl font-black mb-6">Current Squad</h2>
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
            {members.map(m => (
              <div key={m.id} className="flex items-center justify-between p-3 border rounded-2xl hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <img src={m.photo_url} className="w-10 h-10 rounded-full object-cover shadow-sm" />
                  <span className="font-bold text-gray-800">{m.name}</span>
                </div>
                <button 
                  onClick={() => deleteMember(m.id, m.name)}
                  className="bg-red-50 text-red-500 p-2 rounded-lg hover:bg-red-500 hover:text-white transition"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
      <button onClick={() => router.push('/')} className="mt-8 text-gray-400 hover:text-black font-bold">← Back to Hub</button>
    </div>
  );
}