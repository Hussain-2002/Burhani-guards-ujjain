import Link from "next/link";
import { Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white/90 text-black px-6 md:px-12 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-between">
        {/* Left Section - Company Info */}
        <div>
          <h2 className="text-xl font-bold mb-2">
            Burhani Guards <span className="text-blue-600">Ujjain</span>
          </h2>
          <p className="text-sm">
            Al Masjid-us-Saifee Complex <br />
            Ujjain, India
          </p>
          <p className="text-sm mt-2">
            <strong>Phone:</strong> +91 98765 43210 <br />
            <strong>Email:</strong> info@burhaniguards.org
          </p>
        </div>

        {/* Center Section - Useful Links */}
        <div>
          <h2 className="text-xl font-bold mb-2">Useful Links</h2>
          <ul className="flex flex-col gap-1 text-sm">
            <li>
              <Link href="/" className="hover:text-blue-600">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-blue-600">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/rules" className="hover:text-blue-600">
                Rules & Regulations
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-blue-600">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-blue-600">
                Privacy
              </Link>
            </li>
          </ul>
        </div>

        {/* Right Section - Social Networks */}
        <div>
          <h2 className="text-xl font-bold mb-2">Our Social Networks</h2>
          <p className="text-sm mb-3">
            Dr. Syedna Mohammed Burhanuddin Saheb (RA) established Burhani
            Guards International for managing security and flow management during
            Ashara, Zikra, Milaad Mubarak and other international miqaats. Our
            members perform khidmat of Aqa Maula (TUS) and mumineen.
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            className="inline-flex items-center justify-center p-2 bg-blue-600 text-white rounded-full hover:bg-blue-800 transition"
          >
            <Instagram className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-300 mt-6 pt-3 text-center text-gray-500 text-sm">
        <p>
          © Copyright {new Date().getFullYear()} -{" "}
          <strong>Burhani Guards Ujjain</strong>. All Rights Reserved
        </p>
        <p className="mt-1">
          Design & Developed by <strong>Hussain Maheshwarwala</strong>
        </p>
      </div>
    </footer>
  );
}
