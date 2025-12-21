import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  className?: string;
  color?: "primary" | "green" | "red" | "orange";
}

export function StatsCard({ title, value, icon: Icon, trend, trendUp, className, color = "primary" }: StatsCardProps) {
  const colorMap = {
    primary: "text-primary bg-primary/10",
    green: "text-emerald-600 bg-emerald-100",
    red: "text-rose-600 bg-rose-100",
    orange: "text-orange-600 bg-orange-100",
  };

  return (
    <div className={cn("bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300", className)}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-gray-500 font-sans">{title}</p>
          <h3 className="text-2xl font-bold text-gray-900 mt-2 font-display">{value}</h3>
          
          {trend && (
            <div className={cn("flex items-center mt-2 text-xs font-medium", trendUp ? "text-emerald-600" : "text-rose-600")}>
              <span>{trend}</span>
              <span className="mr-1">{trendUp ? "↑" : "↓"}</span>
            </div>
          )}
        </div>
        
        <div className={cn("p-3 rounded-xl", colorMap[color])}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}
