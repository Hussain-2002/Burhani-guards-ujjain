"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo / Site Name */}
        <div className="text-xl font-bold text-blue-700">
          Burhani Guard Society
        </div>

        {/* Navigation Links */}
        <div className="space-x-6">
          <Link href="/" className="text-gray-700 hover:text-blue-700">
            Home
          </Link>
          <Link href="/about" className="text-gray-700 hover:text-blue-700">
            About Us
          </Link>
          <Link href="/gallery" className="text-gray-700 hover:text-blue-700">
            Gallery
          </Link>
          <Link href="/rules" className="text-gray-700 hover:text-blue-700">
            Rules
          </Link>
          <Link href="/contact" className="text-gray-700 hover:text-blue-700">
            Contact Us
          </Link>
        </div>
      </div>
    </nav>
  );
}
