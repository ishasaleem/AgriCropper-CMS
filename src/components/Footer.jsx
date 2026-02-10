import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-black/70 text-white backdrop-blur-md py-12 mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row justify-between gap-10">

        {/* Left: Logo & Description */}
        <div className="flex flex-col gap-3">
          <span className="font-bold text-2xl tracking-wide">AgriCropper</span>
          <p className="text-gray-300 max-w-sm">
            Your all-in-one dashboard to manage farms, track data, and make smarter agricultural decisions.
          </p>
        </div>

        {/* Center: Contact Info */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-lg mb-2">Contact Us</h3>
          <div className="flex items-center gap-2 text-gray-300">
            <Mail size={18} /> support@agricms.com
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <Phone size={18} /> +1 (234) 567-890
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            Version: <span className="text-green-400 font-semibold">1.0.0</span>
          </div>
        </div>

        {/* Right: Social Media */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-lg mb-2">Follow Us</h3>
          <div className="flex gap-4">
            <Facebook className="hover:text-blue-500 cursor-pointer transition" />
            <Twitter className="hover:text-blue-400 cursor-pointer transition" />
            <Instagram className="hover:text-pink-500 cursor-pointer transition" />
            <Linkedin className="hover:text-blue-600 cursor-pointer transition" />
          </div>
          <p className="mt-4 text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} AgriCropper. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
