"use client";

import Image from "next/image";
import React from "react";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-green-900 text-white font-serif">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 ">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-center md:text-left py-12">
          
          {/* Logo + About */}
          <div>
            <div className="flex md:justify-start justify-center items-center space-x-2 pb-4">
              <div className="bg-orange-500 w-14 h-14 flex items-center justify-center rounded-full shadow-lg shadow-orange-300/40">
                <Image
                  src="/images/logo.webp"
                  alt="logo"
                  width={50}
                  height={50}
                  className="object-contain"
                />
              </div>
              <h2 className="font-bold text-xl">Work Nest Consultancy</h2>
            </div>

            <p className="text-gray-200 text-sm leading-relaxed">
              Dream Big, Fly Far - Your trusted partner for overseas education
              and career opportunities.
            </p>

            <div className="mt-6">
              <h1 className="text-orange-400 font-semibold">Office Hours</h1>
              <p>Sun–Fri, 10:00 – 18:00 NST</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-orange-400">
              Quick Links
            </h3>
            <ul className="space-y-2 text-gray-200">
              <li><a href="#" className="hover:text-orange-400 transition">Courses</a></li>
              <li><a href="#" className="hover:text-orange-400 transition">Universities</a></li>
              <li><a href="#" className="hover:text-orange-400 transition">Countries</a></li>
              <li><a href="#" className="hover:text-orange-400 transition">Service</a></li>
              <li><a href="#" className="hover:text-orange-400 transition">About Us</a></li>
            </ul>
          </div>

          {/* Social Icons */}
          <div>
            <h1 className="font-semibold text-lg mb-4 text-orange-400">Follow Us:</h1>
            <div className="flex flex-col space-y-3">

              <div className="flex items-center gap-2 cursor-pointer">
                <div className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-600">
                  <Facebook size={16} />
                </div>
                <span className="hover:text-orange-400">Facebook</span>
              </div>

              <div className="flex items-center gap-2 cursor-pointer">
                <div className="w-7 h-7 flex items-center justify-center rounded-full bg-pink-500">
                  <Instagram size={16} />
                </div>
                <span className="hover:text-orange-400">Instagram</span>
              </div>

              <div className="flex items-center gap-2 cursor-pointer">
                <div className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-700">
                  <Linkedin size={16} />
                </div>
                <span className="hover:text-orange-400">LinkedIn</span>
              </div>

              <div className="flex items-center gap-2 cursor-pointer">
                <div className="w-7 h-7 flex items-center justify-center rounded-full bg-red-600">
                  <Youtube size={16} />
                </div>
                <span className="hover:text-orange-400">YouTube</span>
              </div>

            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-orange-400">Contact Us</h3>

            <div className="flex flex-col items-center md:items-start space-y-3">
              <p className="flex items-center space-x-2">
                <MapPin size={40} />
                <span>Kathmandu 32, Pepsicola (Garden Chowk), Nepal</span>
              </p>

              <p className="flex items-center space-x-2">
                <Phone size={20} />
                <span>+977 9848700803</span>
              </p>

              <p className="flex items-center space-x-2">
                <Mail size={20} />
                <span>worknestconsultancy@gmail.com</span>
              </p>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-green-700 mt-4 pt-4 flex justify-center text-center">
          <p className="text-gray-300 text-sm">
            © {new Date().getFullYear()} Work Nest Consultancy. All rights reserved. |
            Made with <span className="text-orange-400">❤️</span> by{" "}
            <span className="text-white font-semibold">LL</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
