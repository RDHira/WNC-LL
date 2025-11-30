"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { ArrowUpIcon } from "lucide-react";
import { Button } from "@/components/ui/button";


export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 lg:px-10">
        <div className="flex items-center justify-between h-16">

          {/* Logo + Brand */}
          <a href="#" className="flex items-center cursor-pointer gap-3">
            <img
              src="/images/logo.webp"
              alt="Logo"
              className="w-12 h-12 object-contain"
            />
            <h1 className="font-bold text-xl text-gray-800 tracking-wide">
              Work Nest Consultancy
            </h1>
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8 text-gray-700 font-medium">
            <a href="/" className="hover:text-orange-600">Courses</a>
            <a href="#" className="hover:text-orange-600">Universities</a>
            <a href="#" className="hover:text-orange-600">Countries</a>
            <a href="#" className="hover:text-orange-600">More ▾</a>
          </div>

          {/* Buttons */}
          <div className="hidden lg:flex items-center  gap-3">
             <Button variant="outline" className=" bg-green-700 text-orange-100 cursor-pointer hover:text-orange-100 hover:bg-orange-700">SIGN IN</Button>
             <Button variant="outline" className=" bg-orange-700 text-green-100 cursor-pointer hover:text-green-100 hover:bg-green-700"> BOOK NOW</Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden p-2 rounded-md border border-gray-300" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {open && (
        <div className="lg:hidden bg-white shadow-inner p-5 space-y-4 text-gray-800 font-medium">
          <a href="#" className="block hover:text-orange-600">Courses</a>
          <a href="#" className="block hover:text-orange-600">Universities</a>
          <a href="#" className="block hover:text-orange-600">Countries</a>
          <a href="#" className="block hover:text-orange-600">Services</a>
          <a href="#" className="block hover:text-orange-600">More ▾</a>

          <div className="pt-3 space-y-3">
            <button className="w-full py-2 bg-green-600 text-white rounded-full hover:bg-orange-700 transition">
              SIGN IN
            </button>
            <button className="w-full py-2 bg-orange-600 text-white rounded-full hover:bg-green-700 transition">
              BOOK NOW
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
