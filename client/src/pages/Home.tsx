import { useStats } from "@/hooks/use-transactions";
import { StatsCard } from "@/components/StatsCard";
import { Navbar } from "@/components/Navbar";
import { Users, Wallet, ArrowDownLeft, ArrowUpRight, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export default function Home() {
  const { data: stats, isLoading, error } = useStats();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto p-8 text-center">
          <h2 className="text-red-500 text-xl font-bold">حدث خطأ أثناء تحميل البيانات</h2>
          <p className="text-gray-500 mt-2">يرجى المحاولة مرة أخرى لاحقاً</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Welcome Section */}
        <div className="mb-10">
          <h1 className="text-3xl font-display font-bold text-gray-900">مرحباً بك 👋</h1>
          <p className="text-gray-500 mt-2 text-lg">نظرة عامة على أدائك المالي لهذا الشهر</p>
        </div>

        {/* Stats Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-32 rounded-2xl" />
            ))}
          </div>
        ) : (
          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
          >
            <motion.div variants={item}>
              <StatsCard
                title="إجمالي العملاء"
                value={stats?.totalCustomers || 0}
                icon={Users}
                color="primary"
                className="card-hover"
              />
            </motion.div>
            <motion.div variants={item}>
              <StatsCard
                title="الرصيد الحالي"
                value={`${stats?.currentBalance.toLocaleString()} ج.م`}
                icon={Wallet}
                color="orange"
                className="card-hover"
              />
            </motion.div>
            <motion.div variants={item}>
              <StatsCard
                title="مدفوعات داخلة"
                value={`${stats?.incomingTotal.toLocaleString()} ج.م`}
                icon={ArrowDownLeft}
                color="green"
                trend="آخر 30 يوم"
                trendUp={true}
                className="card-hover"
              />
            </motion.div>
            <motion.div variants={item}>
              <StatsCard
                title="مدفوعات خارجة"
                value={`${stats?.outgoingTotal.toLocaleString()} ج.م`}
                icon={ArrowUpRight}
                color="red"
                className="card-hover"
              />
            </motion.div>
          </motion.div>
        )}

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold font-display text-gray-900">النشاط الشهري</h3>
                <p className="text-sm text-gray-500">حركة المدفوعات خلال العام الحالي</p>
              </div>
              <div className="p-2 bg-primary/5 rounded-xl text-primary">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            
            <div className="h-[300px] w-full" dir="ltr">
              {isLoading ? (
                <Skeleton className="w-full h-full rounded-xl" />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats?.monthlyStats || []}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#64748b', fontSize: 12 }}
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#64748b', fontSize: 12 }}
                      tickFormatter={(value) => `${value}`}
                    />
                    <Tooltip 
                      cursor={{ fill: '#f8fafc' }}
                      contentStyle={{ 
                        borderRadius: '12px', 
                        border: 'none', 
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                        fontFamily: 'Cairo'
                      }}
                    />
                    <Bar 
                      dataKey="value" 
                      fill="hsl(262 83% 58%)" 
                      radius={[4, 4, 0, 0]} 
                      barSize={40}
                    />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary to-indigo-700 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-primary/20">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
            
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold font-display mb-2">النشرة المالية</h3>
                <p className="text-white/80 leading-relaxed">
                  تابع آخر التحديثات والتقارير المالية لتحسين أداء عملك وزيادة الأرباح.
                </p>
              </div>
              
              <div className="mt-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                    <span className="text-sm font-medium">نصيحة اليوم</span>
                  </div>
                  <p className="text-sm text-white/90">
                    مراجعة المدفوعات المتأخرة بشكل دوري يساعد في تحسين التدفق النقدي بنسبة 15%.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
