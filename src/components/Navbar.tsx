// src/components/Navbar.tsx
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo/Title */}
        <h1 className="text-2xl font-bold text-blue-600">
          <Link href="/">Gang Hub</Link>
        </h1>

        {/* Links */}
        <div className="flex gap-6">
          <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium">Home</Link>
          <Link href="/gallery" className="text-gray-600 hover:text-blue-600 font-medium">Gallery</Link>
          <Link href="/contact" className="text-gray-600 hover:text-blue-600 font-medium">Contact</Link>
        </div>
      </div>
    </nav>
  );
}