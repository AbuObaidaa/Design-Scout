import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useCustomers } from "@/hooks/use-customers";
import { useCreateTransaction } from "@/hooks/use-transactions";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ArrowLeft, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { z } from "zod";

export default function NewTransaction() {
  const [_, setLocation] = useLocation();
  const { data: customers } = useCustomers();
  const { mutate, isPending } = useCreateTransaction();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    customerId: "",
    amount: "",
    type: "in" as "in" | "out",
    date: new Date().toISOString().split("T")[0],
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.customerId || !formData.amount) {
      toast({ title: "بيانات ناقصة", description: "يرجى تعبئة جميع الحقول المطلوبة", variant: "destructive" });
      return;
    }

    mutate({
      customerId: parseInt(formData.customerId),
      amount: parseFloat(formData.amount),
      type: formData.type,
      date: new Date(formData.date),
      description: formData.description,
      currency: "EGP"
    }, {
      onSuccess: () => {
        toast({ title: "تم بنجاح", description: "تم تسجيل العملية المالية بنجاح" });
        setLocation("/transactions");
      },
      onError: (err) => {
        toast({ title: "خطأ", description: err.message, variant: "destructive" });
      }
    });
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => setLocation("/")} className="rounded-full hover:bg-gray-100">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-2xl font-bold font-display text-gray-900">تسجيل عملية جديدة</h1>
        </div>

        <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-primary to-indigo-400"></div>
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Transaction Type Selection */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'in' })}
                  className={cn(
                    "flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-200 gap-3",
                    formData.type === 'in' 
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm" 
                      : "border-gray-100 bg-white text-gray-500 hover:border-emerald-200 hover:bg-emerald-50/30"
                  )}
                >
                  <div className={cn("p-2 rounded-full", formData.type === 'in' ? "bg-emerald-200" : "bg-gray-100")}>
                    <ArrowDownLeft className="w-6 h-6" />
                  </div>
                  <span className="font-bold">استلام دفعة</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'out' })}
                  className={cn(
                    "flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-200 gap-3",
                    formData.type === 'out' 
                      ? "border-rose-500 bg-rose-50 text-rose-700 shadow-sm" 
                      : "border-gray-100 bg-white text-gray-500 hover:border-rose-200 hover:bg-rose-50/30"
                  )}
                >
                  <div className={cn("p-2 rounded-full", formData.type === 'out' ? "bg-rose-200" : "bg-gray-100")}>
                    <ArrowUpRight className="w-6 h-6" />
                  </div>
                  <span className="font-bold">دفع مبلغ</span>
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>العميل</Label>
                  <Select 
                    value={formData.customerId} 
                    onValueChange={(val) => setFormData({ ...formData, customerId: val })}
                  >
                    <SelectTrigger className="h-12 rounded-xl bg-white border-gray-200 text-right">
                      <SelectValue placeholder="اختر العميل..." />
                    </SelectTrigger>
                    <SelectContent>
                      {customers?.map((customer) => (
                        <SelectItem key={customer.id} value={String(customer.id)} className="text-right flex-row-reverse">
                          {customer.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>المبلغ (ج.م)</Label>
                  <div className="relative">
                    <Input 
                      type="number" 
                      placeholder="0.00"
                      className="h-12 text-lg font-mono pl-12 rounded-xl bg-white border-gray-200 focus:ring-primary/20"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      min="0"
                      step="0.01"
                    />
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-sm pointer-events-none">
                      EGP
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>تاريخ العملية</Label>
                  <Input 
                    type="date" 
                    className="h-12 rounded-xl bg-white border-gray-200"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>ملاحظات (اختياري)</Label>
                  <Textarea 
                    placeholder="أضف وصفاً للعملية..."
                    className="min-h-[100px] rounded-xl bg-white border-gray-200 resize-none"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
              </div>

              <div className="pt-4">
                <Button 
                  type="submit" 
                  className="w-full h-12 text-lg font-bold rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
                  disabled={isPending}
                >
                  {isPending ? (
                    <>
                      <Loader2 className="w-5 h-5 ml-2 animate-spin" />
                      جاري التسجيل...
                    </>
                  ) : "تسجيل العملية"}
                </Button>
              </div>

            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
