import { MessageSquare } from "lucide-react";
import { Bell } from "lucide-react";
import { Users } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* <DashMenu /> */}
      <main className="flex-1 bg-gray-50 overflow-y-auto">{children}</main>

      {/* Top bar */}
      <div className="w-[1050px] h-20 bg-[#013C3C] rounded text-white flex items-center justify-between px-8">
        {/* Left section */}
        <div className="flex items-center gap-5">
          <a href="#" className="hover:underline">
            Users
          </a>
        </div>

        {/* Right section */}
        <div className="flex items-center justify-around gap-3 cursor-pointer">
          {/* Message icon with badge */}
          <div className="relative flex items-center gap-2">
           
            {/* Notification badge */}
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-semibold rounded-full w-4 h-4 flex items-center justify-center">
              2
            </span>
             <MessageSquare className="w-6 h-6 text-white" />
             <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-semibold rounded-full w-4 h-4 flex items-center justify-center">
              5
            </span>
             <Bell className="w-6 h-6 text-white" />
          </div>

          {/* <img
            src="/logo.webp"
            alt="Company Logo"
            className="w-10 h-10 rounded-full"
          /> */}
          <Users size={35} color="#F68C42" strokeWidth={2} />
          <h1 className="font-semibold text-lg">WorkNest Consultancy</h1>
        </div>
      </div>
    </div>
  );
}
