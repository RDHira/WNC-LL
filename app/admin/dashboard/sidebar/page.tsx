'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Building,
  LogOut,
  Book,
  FilePlus,
  Bell,
} from 'lucide-react';

interface MenuItem {
  name: string;
  icon: React.ReactNode;
  href: string;
}

const DashMenu: React.FC = () => {
  const pathname = usePathname();

  const menuItems: MenuItem[] = [
    { name: 'Dashboard', icon: <LayoutDashboard size={25} />, href: '/dashboard' },
    { name: 'Students Visa', icon: <Users size={25} />, href: '/dashboard/students' },
    { name: 'Applicants List', icon: <GraduationCap size={25} />, href: '/dashboard/applicants' },
    { name: 'Universities', icon: <Building size={25} />, href: '/dashboard/universities' },
    { name: 'IELTS Booking', icon: <Book size={25} />, href: '/dashboard/ielts-booking' },
    { name: 'Add Documents', icon: <FilePlus size={25} />, href: '/dashboard/add-documents' },
    { name: 'Notification', icon: <Bell size={25} />, href: '/dashboard/notifications' },
  ];

  return (
    <div className="h-screen w-72 bg-[#013C3C] rounded text-white flex flex-col justify-between shadow-lg">
      {/* Top: Logo + Menu */}
      <div>
        <div className="flex flex-col items-center justify-center py-6 border-b border-[#0F5E5E] cursor-pointer">
          <div className="relative w-20 h-20 mb-3">
            <Image
              src="/images/logo.webp"
              alt="WorkNest Consultancy Logo"
              fill
              className="object-contain rounded-full"
            />
          </div>
          <h1 className="text-3xl font-bold tracking-wide text-[#F68C42]">Work Nest</h1>
          <p className="text-xl font-bold text-gray-300 mt-1">Consultancy</p>
        </div>

        <nav className="mt-6 flex flex-col space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const isDashboard = item.name.toLowerCase() === "dashboard";

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-6 py-3 font-medium transition-all rounded-lg 
                  ${
                    isDashboard
                      ? "bg-[#F68C42] mx-4 text-white text-lg font-semibold hover:bg-[#e67c2c]"
                      : isActive
                      ? "bg-[#0F5E5E] text-[#F68C42]"
                      : "text-gray-300 hover:bg-[#0F5E5E]/70 hover:text-[#F68C42]"
                  }`}
              >
                {item.icon}
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom: Logout */}
      <div className="p-6 border-t border-[#0F5E5E]">
        <button className="flex items-center gap-3 text-gray-300 hover:text-[#F68C42] transition">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
};

export default DashMenu;
