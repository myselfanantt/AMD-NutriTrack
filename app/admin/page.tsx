"use client";

import { Users, Utensils, Activity, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Platform Overview</h1>
        <p className="mt-2 text-gray-600">Monitor NutriTrack system health and user engagement.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stats Cards */}
        {[
          { label: "Total Users", value: "2,543", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Meals Logged", value: "12,094", icon: Utensils, color: "text-orange-600", bg: "bg-orange-50" },
          { label: "Avg Platform Health", value: "72/100", icon: Activity, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Active Weekly", value: "+14.2%", icon: TrendingUp, color: "text-red-600", bg: "bg-red-50" },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tables & Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 line-clamp-1">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Engagement Pulse</h2>
          <div className="h-64 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center text-gray-400 skeleton">
             {/* Chart goes here */}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Flags</h2>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-start gap-3 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                <div className="w-2 h-2 rounded-full bg-amber-400 mt-2" />
                <div>
                  <p className="text-sm font-medium text-gray-800">Unusual logging activity</p>
                  <p className="text-xs text-gray-400">User 48{i}9 logged 12 meals in 1h.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
