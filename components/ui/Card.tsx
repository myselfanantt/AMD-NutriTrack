import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = "", hover = false, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl border border-gray-100 shadow-sm
        ${hover ? "hover:shadow-md hover:-translate-y-0.5 cursor-pointer" : ""}
        transition-all duration-200 ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`px-6 pt-5 pb-0 ${className}`}>{children}</div>;
}

export function CardBody({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`p-6 ${className}`}>{children}</div>;
}

interface StatCardProps {
  label: string;
  value: string | number;
  icon: string;
  trend?: { value: number; direction: "up" | "down" };
  color?: "green" | "amber" | "blue" | "violet" | "red";
}

const STAT_COLORS = {
  green:  { bg: "bg-green-50",  text: "text-green-600",  iconBg: "bg-green-100"  },
  amber:  { bg: "bg-amber-50",  text: "text-amber-600",  iconBg: "bg-amber-100"  },
  blue:   { bg: "bg-blue-50",   text: "text-blue-600",   iconBg: "bg-blue-100"   },
  violet: { bg: "bg-violet-50", text: "text-violet-600", iconBg: "bg-violet-100" },
  red:    { bg: "bg-red-50",    text: "text-red-600",    iconBg: "bg-red-100"    },
};

export function StatCard({ label, value, icon, color = "green" }: StatCardProps) {
  const c = STAT_COLORS[color];
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">{label}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`w-10 h-10 ${c.iconBg} rounded-xl flex items-center justify-center text-xl`}>
          {icon}
        </div>
      </div>
    </Card>
  );
}
