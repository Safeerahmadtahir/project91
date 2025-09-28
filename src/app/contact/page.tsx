import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">My Website</h1>
          <div className="space-x-6">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <Link href="/about" className="hover:text-blue-600">About</Link>
            <Link href="/contact" className="text-blue-600 font-medium">Contact</Link>
          </div>
        </div>
      </nav>
      
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center">
          <Image
            src="/vercel.svg"
            alt="Contact Icon"
            width={150}
            height={40}
            className="mx-auto mb-8"
          />
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h2>
          <p className="text-lg text-gray-600">Get in touch with us for any inquiries.</p>
        </div>
      </main>
    </div>
  );
};

export default ContactPage;