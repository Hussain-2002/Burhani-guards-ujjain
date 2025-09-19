"use client";

import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen w-full">
      {/* Main Content Section with Background */}
      <div
        className="relative flex flex-col min-h-screen w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/background-image.png')" }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-50 z-10" />

        {/* Header: Announcement + Navbar */}
        <div className="relative z-20">
          <AnnouncementBar />
          <Navbar />
        </div>

        {/* Page Content */}
        <main className="flex-1 relative z-20 flex flex-col items-center justify-center text-white text-center px-4 py-6">
          {children}
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-white text-black w-full">
        <Footer />
      </footer>
    </div>
  );
}
