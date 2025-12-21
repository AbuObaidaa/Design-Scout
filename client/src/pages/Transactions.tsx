import { useTransactions } from "@/hooks/use-transactions";
import { Navbar } from "@/components/Navbar";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { ArrowDownLeft, ArrowUpRight, Filter, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

export default function Transactions() {
  // Parse query params to filter by customer if needed
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const customerId = searchParams.get("customerId") ? Number(searchParams.get("customerId")) : undefined;

  const { data: transactions, isLoading } = useTransactions(customerId);

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold font-display text-gray-900">سجل المدفوعات</h1>
            <p className="text-gray-500 mt-1">تتبع جميع العمليات المالية الصادرة والواردة</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 p-5 bg-gray-50/50 border-b border-gray-100 text-sm font-medium text-gray-500">
            <div className="col-span-4 md:col-span-3">العميل</div>
            <div className="col-span-4 md:col-span-3">المبلغ</div>
            <div className="col-span-4 md:col-span-3">التاريخ</div>
            <div className="hidden md:block md:col-span-3">الحالة</div>
          </div>

          {isLoading ? (
            <div className="p-4 space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-16 w-full rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {transactions?.map((transaction, index) => (
                <motion.div
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="grid grid-cols-12 gap-4 p-5 items-center hover:bg-gray-50/50 transition-colors"
                >
                  {/* Customer Info */}
                  <div className="col-span-4 md:col-span-3 flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center",
                      transaction.type === 'in' ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
                    )}>
                      {transaction.type === 'in' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{transaction.customerName}</p>
                      <p className="text-xs text-gray-500 truncate max-w-[120px]">{transaction.description || "بدون وصف"}</p>
                    </div>
                  </div>

                  {/* Amount */}
                  <div className="col-span-4 md:col-span-3">
                    <span className={cn(
                      "font-bold font-mono text-base",
                      transaction.type === 'in' ? "text-emerald-600" : "text-rose-600"
                    )}>
                      {transaction.type === 'in' ? "+" : "-"}{transaction.amount.toLocaleString()} ج.م
                    </span>
                  </div>

                  {/* Date */}
                  <div className="col-span-4 md:col-span-3 text-sm text-gray-600">
                    {format(new Date(transaction.date), "d MMMM yyyy", { locale: ar })}
                  </div>

                  {/* Status */}
                  <div className="hidden md:block md:col-span-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      مكتملة
                    </span>
                  </div>
                </motion.div>
              ))}

              {transactions?.length === 0 && (
                <div className="py-20 text-center text-gray-400">
                  <p>لا توجد عمليات مسجلة حتى الآن</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
