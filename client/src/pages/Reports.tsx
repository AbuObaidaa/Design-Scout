import { Navbar } from "@/components/Navbar";
import { useStats } from "@/hooks/use-transactions";
import { useCustomers } from "@/hooks/use-customers";
import { useTransactions } from "@/hooks/use-transactions";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, Users, Zap, Target, DollarSign } from "lucide-react";
import { motion } from "framer-motion";

export default function Reports() {
  const { data: stats, isLoading: statsLoading } = useStats();
  const { data: customers, isLoading: customersLoading } = useCustomers();
  const { data: transactions, isLoading: txLoading } = useTransactions();

  const isLoading = statsLoading || customersLoading || txLoading;

  // Calculate customer performance
  const customerPerformance = customers?.map(c => ({
    name: c.name,
    balance: c.totalBalance,
    transactions: c.transactionCount,
  })) || [];

  // Type distribution
  const typeDistribution = [
    { name: "مدفوعات واردة", value: stats?.incomingTotal || 0, fill: "#10b981" },
    { name: "مدفوعات صادرة", value: stats?.outgoingTotal || 0, fill: "#ef4444" },
  ];

  // Top customers by activity
  const topCustomers = customers
    ?.sort((a, b) => b.transactionCount - a.transactionCount)
    .slice(0, 5)
    .map(c => ({
      name: c.name.slice(0, 12),
      transactions: c.transactionCount,
      balance: c.totalBalance,
    })) || [];

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-display font-bold text-gray-900">التقارير والتحليلات</h1>
          <p className="text-gray-500 mt-2 text-lg">تحليل شامل للأداء المالي والعمليات</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {isLoading ? (
            <>
              {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 rounded-2xl" />)}
            </>
          ) : (
            <>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden">
                  <div className="h-1 bg-gradient-to-r from-blue-400 to-blue-500"></div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm text-gray-500">إجمالي العملاء</p>
                        <h3 className="text-3xl font-bold text-gray-900 mt-2">{stats?.totalCustomers || 0}</h3>
                      </div>
                      <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                        <Users className="w-6 h-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden">
                  <div className="h-1 bg-gradient-to-r from-emerald-400 to-emerald-500"></div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm text-gray-500">المدفوعات الواردة</p>
                        <h3 className="text-2xl font-bold text-emerald-600 mt-2">{stats?.incomingTotal?.toLocaleString()} ج.م</h3>
                      </div>
                      <div className="p-3 bg-emerald-100 rounded-lg text-emerald-600">
                        <TrendingUp className="w-6 h-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden">
                  <div className="h-1 bg-gradient-to-r from-rose-400 to-rose-500"></div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm text-gray-500">المدفوعات الصادرة</p>
                        <h3 className="text-2xl font-bold text-rose-600 mt-2">{stats?.outgoingTotal?.toLocaleString()} ج.م</h3>
                      </div>
                      <div className="p-3 bg-rose-100 rounded-lg text-rose-600">
                        <Zap className="w-6 h-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden">
                  <div className="h-1 bg-gradient-to-r from-purple-400 to-purple-500"></div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm text-gray-500">الرصيد الصافي</p>
                        <h3 className="text-2xl font-bold text-purple-600 mt-2">{stats?.currentBalance?.toLocaleString()} ج.م</h3>
                      </div>
                      <div className="p-3 bg-purple-100 rounded-lg text-purple-600">
                        <DollarSign className="w-6 h-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </>
          )}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Monthly Activity */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-primary to-indigo-400"></div>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-6">النشاط الشهري</h3>
                {isLoading ? (
                  <Skeleton className="w-full h-[300px] rounded-xl" />
                ) : (
                  <div className="h-[300px] w-full" dir="ltr">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={stats?.monthlyStats || []}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} />
                        <YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
                        <Tooltip cursor={{ fill: '#f8fafc' }} />
                        <Line type="monotone" dataKey="value" stroke="hsl(262 83% 58%)" strokeWidth={2} dot={{ fill: "hsl(262 83% 58%)" }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Distribution */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-pink-400 to-rose-500"></div>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-6">توزيع المدفوعات</h3>
                {isLoading ? (
                  <Skeleton className="w-full h-[300px] rounded-xl" />
                ) : (
                  <div className="h-[300px] w-full" dir="ltr">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={typeDistribution} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value.toLocaleString()}`} outerRadius={100} fill="#8884d8" dataKey="value">
                          {typeDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Top Customers */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-6 h-6 text-orange-600" />
                <h3 className="font-bold text-lg text-gray-900">أكثر العملاء نشاطاً</h3>
              </div>

              {isLoading ? (
                <Skeleton className="w-full h-[300px] rounded-xl" />
              ) : (
                <div className="h-[300px] w-full" dir="ltr">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={topCustomers}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} />
                      <YAxis tick={{ fill: '#64748b', fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="transactions" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}
