import { Link, useLocation } from "wouter";
import { LayoutDashboard, Users, ArrowRightLeft, Plus, BarChart3, Bell, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "الرئيسية", icon: LayoutDashboard },
    { href: "/customers", label: "العملاء", icon: Users },
    { href: "/transactions", label: "سجل المدفوعات", icon: ArrowRightLeft },
    { href: "/reports", label: "التقارير", icon: BarChart3 },
    { href: "/alerts", label: "التنبيهات", icon: Bell },
    { href: "/settings", label: "الإعدادات", icon: Settings },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center shadow-lg shadow-primary/25">
              <span className="text-white font-bold text-xl">م</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 leading-none font-display">مالي</h1>
              <p className="text-xs text-gray-500 mt-1">إدارة مالية ذكية</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1 space-x-reverse bg-gray-50/80 p-1.5 rounded-2xl border border-gray-100">
            {navItems.slice(0, 4).map((item) => {
              const isActive = location === item.href;
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}>
                  <div className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer select-none",
                    isActive 
                      ? "bg-white text-primary shadow-sm ring-1 ring-black/5" 
                      : "text-gray-500 hover:text-gray-900 hover:bg-gray-100/50"
                  )}>
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Action Button */}
          <div className="flex items-center gap-2 lg:gap-3">
            {/* More Menu for small screens */}
            <div className="lg:hidden flex items-center space-x-1 space-x-reverse">
              {navItems.slice(3).map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.href} href={item.href}>
                    <div className="p-2.5 hover:bg-gray-100 rounded-lg transition-colors">
                      <Icon className="w-5 h-5 text-gray-500 hover:text-primary" />
                    </div>
                  </Link>
                );
              })}
            </div>

            <Link href="/transactions/new">
              <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl px-3 lg:px-5 h-11 shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-200 text-sm">
                <Plus className="w-5 h-5 ml-1 lg:ml-2" />
                <span className="hidden sm:inline">عملية جديدة</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
