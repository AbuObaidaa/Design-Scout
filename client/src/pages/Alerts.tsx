import { Navbar } from "@/components/Navbar";
import { useCustomers } from "@/hooks/use-customers";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, TrendingDown, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Alerts() {
  const { data: customers, isLoading } = useCustomers();

  // Get customers with negative balance (owed money)
  const debtors = customers?.filter(c => c.totalBalance > 0) || [];
  const creditors = customers?.filter(c => c.totalBalance < 0) || [];

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-display font-bold text-gray-900 flex items-center gap-3">
            <AlertCircle className="w-8 h-8 text-rose-600" />
            التنبيهات والتذكيرات
          </h1>
          <p className="text-gray-500 mt-2 text-lg">تتبع المدفوعات المستحقة والمتأخرة</p>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {isLoading ? (
            <>
              <Skeleton className="h-32 rounded-2xl" />
              <Skeleton className="h-32 rounded-2xl" />
            </>
          ) : (
            <>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden">
                  <div className="h-1 bg-gradient-to-r from-rose-400 to-rose-500"></div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm text-gray-500">عملاء مدينون</p>
                        <h3 className="text-3xl font-bold text-rose-600 mt-2">{debtors.length}</h3>
                        <p className="text-xs text-gray-500 mt-2">
                          إجمالي المستحقات: {debtors.reduce((acc, c) => acc + c.totalBalance, 0).toLocaleString()} ج.م
                        </p>
                      </div>
                      <div className="p-3 bg-rose-100 rounded-lg text-rose-600">
                        <TrendingDown className="w-6 h-6" />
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
                        <p className="text-sm text-gray-500">عملاء دائنون</p>
                        <h3 className="text-3xl font-bold text-emerald-600 mt-2">{creditors.length}</h3>
                        <p className="text-xs text-gray-500 mt-2">
                          إجمالي الأرصدة: {Math.abs(creditors.reduce((acc, c) => acc + c.totalBalance, 0)).toLocaleString()} ج.م
                        </p>
                      </div>
                      <div className="p-3 bg-emerald-100 rounded-lg text-emerald-600">
                        <Clock className="w-6 h-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </>
          )}
        </div>

        {/* Debtors List */}
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => <Skeleton key={i} className="h-20 rounded-2xl" />)}
          </div>
        ) : (
          <>
            {debtors.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden mb-8">
                  <div className="h-1 bg-gradient-to-r from-rose-400 to-rose-500"></div>
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg text-gray-900 mb-6 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-rose-600" />
                      العملاء المدينون
                    </h3>

                    <div className="space-y-3">
                      {debtors.map((customer, idx) => (
                        <motion.div
                          key={customer.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="p-4 bg-gradient-to-r from-rose-50 to-rose-50/50 rounded-xl border border-rose-100 hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <p className="font-bold text-gray-900">{customer.name}</p>
                              <p className="text-sm text-gray-500 mt-1">
                                {customer.transactionCount} عملية | آخر رصيد: {customer.totalBalance.toLocaleString()} ج.م
                              </p>
                            </div>
                            <div className="text-right">
                              <span className="block text-2xl font-bold text-rose-600">
                                {customer.totalBalance.toLocaleString()} ج.م
                              </span>
                              <span className="text-xs text-rose-600 font-semibold">مستحق الدفع</span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {creditors.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden">
                  <div className="h-1 bg-gradient-to-r from-emerald-400 to-emerald-500"></div>
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg text-gray-900 mb-6 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-emerald-600" />
                      العملاء الدائنون
                    </h3>

                    <div className="space-y-3">
                      {creditors.map((customer, idx) => (
                        <motion.div
                          key={customer.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="p-4 bg-gradient-to-r from-emerald-50 to-emerald-50/50 rounded-xl border border-emerald-100 hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <p className="font-bold text-gray-900">{customer.name}</p>
                              <p className="text-sm text-gray-500 mt-1">
                                {customer.transactionCount} عملية | آخر رصيد: {customer.totalBalance.toLocaleString()} ج.م
                              </p>
                            </div>
                            <div className="text-right">
                              <span className="block text-2xl font-bold text-emerald-600">
                                {Math.abs(customer.totalBalance).toLocaleString()} ج.م
                              </span>
                              <span className="text-xs text-emerald-600 font-semibold">رصيد دائن</span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {debtors.length === 0 && creditors.length === 0 && (
              <div className="text-center py-16">
                <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">لا توجد تنبيهات حالياً</p>
                <p className="text-gray-500 text-sm mt-2">جميع الحسابات متزنة</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
