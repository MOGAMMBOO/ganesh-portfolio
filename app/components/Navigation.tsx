'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 bg-gray-900/90 backdrop-blur-sm z-50 border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-8 py-4">
        <div className="flex justify-center space-x-8">
          <Link 
            href="/" 
            className={`px-4 py-2 rounded-lg transition-colors ${
              pathname === '/' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:text-white hover:bg-gray-800'
            }`}
          >
            Home
          </Link>
          <Link 
            href="/about" 
            className={`px-4 py-2 rounded-lg transition-colors ${
              pathname === '/about' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:text-white hover:bg-gray-800'
            }`}
          >
            About
          </Link>
          <Link 
            href="/projects" 
            className={`px-4 py-2 rounded-lg transition-colors ${
              pathname === '/projects' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:text-white hover:bg-gray-800'
            }`}
          >
            Projects
          </Link>
        </div>
      </div>
    </nav>
  );
}