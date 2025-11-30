"use client";

import React, { useState } from "react";
import {
  Mail,
  Phone,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  X
} from "lucide-react";
import { div } from "motion/react-client";

export default function HeaderBar() {
  const [showHeader, setShowHeader] = useState(true);

  if (!showHeader) return null;

  return (
    <div>

     <div className="w-full  bg-orange-200 text-gray-900 px-4 md:px-10 shadow-md border-gray-200">

      {/* Make whole header responsive */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-3">

        {/* Left: Email + Phone */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-sm font-medium text-gray-700">

          {/* Email */}
          <div className="flex items-center gap-2">
            <Mail size={18} />
            <span className="hover:text-teal-700 cursor-pointer">worknextconsultancy.com</span>
          </div>

          {/* Phone numbers */}
          <div className="flex items-center gap-1 flex-wrap justify-center sm:justify-start">
            <Phone size={18} />
            <span className="hover:text-teal-700 cursor-pointer">+977-9848700803</span> <span>||</span>
            <span className="hover:text-teal-700 cursor-pointer">9745401836</span> <span>||</span>
            <span className="hover:text-teal-700 cursor-pointer">9851031038</span>
          </div>

        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4 text-gray-600">
          <Facebook size={16} className="hover:text-blue-600 transition cursor-pointer" />
          <Instagram size={16} className="hover:text-pink-600 transition cursor-pointer" />
          <Twitter size={16} className="hover:text-sky-500 transition cursor-pointer" />
          <Linkedin size={16} className="hover:text-blue-700 transition cursor-pointer" />
        </div>

        {/* Close Button */}
        <button onClick={() => setShowHeader(false)} className="p-2 rounded-full hover:bg-orange-300 transition" >
          <X size={18} className="text-gray-700 cursor-pointer" />
        </button>

      </div>
    </div>
    </div>
  );
}
