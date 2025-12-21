import { useCustomer, useCreateTransaction } from "@/hooks/use-customers";
import { useTransactions } from "@/hooks/use-transactions";
import { useToast } from "@/hooks/use-toast";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useLocation } from "wouter";
import { ArrowLeft, Phone, Mail, ArrowDownLeft, ArrowUpRight, TrendingUp, Calendar } from "lucide-react";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function CustomerDetails() {
  const [location] = useLocation();
  const params = new URLSearchParams(window.location.search);
  const customerId = params.get("id") ? Number(params.get("id")) : undefined;

  const { data: customer, isLoading: customerLoading } = useCustomer(customerId || 0);
  const { data: transactions, isLoading: txLoading } = useTransactions(customerId);
  const { toast } = useToast();

  if (!customerId) return null;

  const isLoading = customerLoading || txLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pb-20">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <Skeleton className="h-screen rounded-2xl" />
        </main>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="min-h-screen bg-background pb-20">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 text-center">
          <p className="text-gray-500">العميل غير موجود</p>
        </main>
      </div>
    );
  }

  const customerTxs = transactions?.filter(t => t.customerId === customerId) || [];
  const incomingTotal = customerTxs.reduce((acc, t) => t.type === 'in' ? acc + t.amount : acc, 0);
  const outgoingTotal = customerTxs.reduce((acc, t) => t.type === 'out' ? acc + t.amount : acc, 0);

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => window.history.back()} className="rounded-full hover:bg-gray-100">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold font-display text-gray-900">{customer.name}</h1>
            <p className="text-gray-500 mt-1">إدارة حساب العميل والعمليات المالية</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Customer Info Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-primary to-indigo-400"></div>
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-100 to-blue-100 border-2 border-primary/20 flex items-center justify-center mx-auto mb-4 text-primary font-bold text-2xl">
                    {customer.name.charAt(0)}
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">{customer.name}</h2>
                </div>

                <div className="space-y-3">
                  {customer.email && (
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Mail className="w-5 h-5 text-primary" />
                      <span className="text-sm text-gray-600 break-all">{customer.email}</span>
                    </div>
                  )}
                  {customer.phone && (
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Phone className="w-5 h-5 text-primary" />
                      <span className="text-sm text-gray-600">{customer.phone}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Calendar className="w-5 h-5 text-primary" />
                    <span className="text-sm text-gray-600">
                      {format(new Date(customer.createdAt), "d MMMM yyyy", { locale: ar })}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden h-full">
              <div className="h-2 bg-gradient-to-r from-emerald-400 to-green-500"></div>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">الرصيد الحالي</p>
                    <p className={cn("text-3xl font-bold font-mono", customer.totalBalance > 0 ? "text-rose-600" : "text-emerald-600")}>
                      {Math.abs(customer.totalBalance).toLocaleString()} ج.م
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-1">مدفوعات واردة</p>
                      <p className="text-lg font-bold text-emerald-600">{incomingTotal.toLocaleString()}</p>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-1">مدفوعات صادرة</p>
                      <p className="text-lg font-bold text-rose-600">{outgoingTotal.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden h-full">
              <div className="h-2 bg-gradient-to-r from-purple-400 to-pink-500"></div>
              <CardContent className="p-6 flex flex-col justify-between h-full">
                <div>
                  <h3 className="font-bold text-gray-900 mb-3">إجراءات سريعة</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p>عدد العمليات: <span className="font-bold">{customerTxs.length}</span></p>
                    <p>آخر عملية: <span className="font-bold">{customerTxs.length > 0 ? format(new Date(customerTxs[0].date), "dd/MM", { locale: ar }) : "لا توجد"}</span></p>
                  </div>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 mt-4" onClick={() => window.location.href = "/transactions/new"}>
                  إضافة عملية جديدة
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Transactions List */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-primary to-indigo-400"></div>
            <CardContent className="p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                سجل العمليات المالية
              </h3>

              {customerTxs.length === 0 ? (
                <p className="text-center text-gray-400 py-8">لا توجد عمليات مسجلة</p>
              ) : (
                <div className="space-y-3">
                  {customerTxs.map((tx, idx) => (
                    <motion.div
                      key={tx.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center",
                          tx.type === 'in' ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
                        )}>
                          {tx.type === 'in' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 text-sm">{tx.description || "بدون وصف"}</p>
                          <p className="text-xs text-gray-500">{format(new Date(tx.date), "d MMMM yyyy", { locale: ar })}</p>
                        </div>
                      </div>
                      <span className={cn(
                        "font-bold text-sm",
                        tx.type === 'in' ? "text-emerald-600" : "text-rose-600"
                      )}>
                        {tx.type === 'in' ? '+' : '-'}{tx.amount.toLocaleString()} ج.م
                      </span>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}
