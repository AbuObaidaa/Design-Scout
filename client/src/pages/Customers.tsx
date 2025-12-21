import { useCustomers } from "@/hooks/use-customers";
import { Navbar } from "@/components/Navbar";
import { AddCustomerDialog } from "@/components/AddCustomerDialog";
import { Search, Wallet, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Customers() {
  const { data: customers, isLoading } = useCustomers();
  const [search, setSearch] = useState("");

  const filteredCustomers = customers?.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.phone?.includes(search)
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold font-display text-gray-900">العملاء</h1>
            <p className="text-gray-500 mt-1">إدارة قائمة العملاء وحساباتهم</p>
          </div>
          
          <div className="relative w-full md:w-96">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input 
              placeholder="ابحث باسم العميل أو رقم الهاتف..." 
              className="pr-10 h-11 bg-white border-gray-200 rounded-xl focus:ring-primary/20 text-right"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-48 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0 }}
            >
              <div className="h-full">
                <AddCustomerDialog />
              </div>
            </motion.div>
            
            {filteredCustomers?.map((customer, index) => (
              <motion.div
                key={customer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 flex items-center justify-center text-primary font-bold text-lg">
                      {customer.name.charAt(0)}
                    </div>
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-medium",
                      customer.totalBalance > 0 
                        ? "bg-rose-50 text-rose-600 border border-rose-100" 
                        : customer.totalBalance < 0
                          ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                          : "bg-gray-50 text-gray-600 border border-gray-100"
                    )}>
                      {customer.totalBalance > 0 ? "مدين" : customer.totalBalance < 0 ? "دائن" : "متزن"}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-1 font-display">{customer.name}</h3>
                  <p className="text-sm text-gray-500 mb-6">{customer.phone || "لا يوجد رقم هاتف"}</p>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl mb-4">
                    <div className="flex items-center gap-2 text-gray-500">
                      <Wallet className="w-4 h-4" />
                      <span className="text-sm">الرصيد</span>
                    </div>
                    <span className={cn(
                      "font-bold font-mono dir-ltr",
                      customer.totalBalance > 0 ? "text-rose-600" : "text-emerald-600"
                    )}>
                      {Math.abs(customer.totalBalance).toLocaleString()} ج.م
                    </span>
                  </div>

                  <Link href={`/transactions?customerId=${customer.id}`}>
                    <Button variant="ghost" className="w-full justify-between hover:bg-primary/5 hover:text-primary group-hover:translate-x-1 transition-transform">
                      <span>عرض سجل العمليات</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}

            {filteredCustomers?.length === 0 && (
              <div className="col-span-full flex flex-col items-center justify-center py-20 text-gray-400">
                <Search className="w-16 h-16 mb-4 opacity-20" />
                <p>لا يوجد عملاء مطابقين للبحث</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
