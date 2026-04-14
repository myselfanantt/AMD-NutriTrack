import { ReactNode } from "react";
import Link from "next/link";
import { LayoutDashboard, Users, Activity, LogOut } from "lucide-react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-gray-100">
          <span className="font-bold text-xl text-gray-800">NutriTrack <span className="text-red-600">Admin</span></span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <Link href="/admin" className="flex items-center gap-3 px-3 py-2 text-red-700 bg-red-50 rounded-xl font-medium">
            <LayoutDashboard className="w-5 h-5" />
            Overview
          </Link>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-xl font-medium cursor-not-allowed opacity-50">
            <Users className="w-5 h-5" />
            Users
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-xl font-medium cursor-not-allowed opacity-50">
            <Activity className="w-5 h-5" />
            System Logs
          </button>
        </nav>

        <div className="p-4 border-t border-gray-100">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition-all">
            <LogOut className="w-5 h-5" />
            Exit Admin
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 md:hidden">
            <span className="font-bold text-lg text-gray-800">Admin Panel</span>
            <Link href="/dashboard" className="text-sm text-red-600 font-medium">Exit</Link>
        </div>
        <div className="p-8 max-w-5xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
