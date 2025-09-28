import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">My Website</h1>
          <div className="space-x-6">
            <Link href="/" className="text-blue-600 font-medium">Home</Link>
            <Link href="/about" className="hover:text-blue-600">About</Link>
            <Link href="/contact" className="hover:text-blue-600">Contact</Link>
          </div>
        </div>
      </nav>
      
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center">
          <Image
            src="/meri.jpg"
            alt="Next.js Logo"
            width={200}
            height={50}
            className="mx-auto mb-8"
          />
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Welcome Home</h2>
          <p className="text-lg text-gray-600">Hello, my name is Safeer Rajput Sb. I am a web developer specializing in Next.js and Tailwind CSS. I enjoy building clean, simple, and responsive websites using modern technologies. I am passionate about learning new tools and improving my coding skills every day.</p>
        </div>
      </main>
    </div>
  );
};

export default HomePage;