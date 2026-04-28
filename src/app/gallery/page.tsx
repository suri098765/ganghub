'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase'; // Ensure your path matches your lib folder
import Script from 'next/script';

export default function Gallery() {
  const [mediaItems, setMediaItems] = useState<string[]>([]);

  // 1. Fetch images from Supabase when the page loads
  useEffect(() => {
    async function fetchImages() {
      const { data, error } = await supabase.from('gallery').select('url');
      if (error) {
        console.error('Error fetching images:', error);
      } else if (data) {
        setMediaItems(data.map((item: any) => item.url));
      }
    }
    fetchImages();
  }, []);

  const openUploadWidget = () => {
    // @ts-ignore
    const widget = window.cloudinary.createUploadWidget(
      { cloudName: "dlvh3mjmv", uploadPreset: "buddies" },
      async (error: any, result: any) => {
        if (!error && result && result.event === "success") {
          const newUrl = result.info.secure_url;
          
          // 2. Save the URL to Supabase!
          const { error: insertError } = await supabase.from('gallery').insert([{ url: newUrl }]);
          
          if (insertError) {
            console.error('Error saving to Supabase:', insertError);
          } else {
            // Only update the screen if the database save was successful
            setMediaItems((prev) => [...prev, newUrl]);
          }
        }
      }
    );
    widget.open();
  };

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      {/* Load the external Cloudinary script */}
      <Script src="https://upload-widget.cloudinary.com/global/all.js" strategy="afterInteractive" />

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Gallery</h1>
        <button 
          onClick={openUploadWidget}
          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 shadow-md transition"
        >
          + Upload Media
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {mediaItems.length === 0 ? (
          <p className="text-gray-500">No media uploaded yet. Click upload to start!</p>
        ) : (
          mediaItems.map((url, index) => (
            <div key={index} className="bg-white p-2 rounded-lg shadow">
              <img src={url} alt="Gallery item" className="w-full h-48 object-cover rounded" />
            </div>
          ))
        )}
      </div>
    </main>
  );
}