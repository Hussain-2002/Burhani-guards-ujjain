"use client";
import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="bg-blue-700 text-white text-sm py-2 px-6 flex items-center justify-between">
      {/* Left: Contact Info */}
      <div>
        📞 +91 98765 43210 | ✉️ info@burhaniguardsujjain.com
      </div>

      {/* Right: Login/Register */}
      <div className="space-x-4">
        <Link href="/login" className="hover:underline">
          Login
        </Link>
        <Link href="/register" className="hover:underline">
          Register
        </Link>
      </div>
    </div>
  );
}
