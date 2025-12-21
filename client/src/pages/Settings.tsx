import { Navbar } from "@/components/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings as SettingsIcon, Building2, Bell, Shield, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function Settings() {
  const [appName, setAppName] = useState("نظام الإدارة المالية");
  const [companyName, setCompanyName] = useState("شركتي");
  const [email, setEmail] = useState("info@company.com");
  const [phone, setPhone] = useState("0501234567");
  const [currency, setCurrency] = useState("EGP");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "تم الحفظ",
      description: "تم حفظ الإعدادات بنجاح",
    });
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-display font-bold text-gray-900 flex items-center gap-3">
            <SettingsIcon className="w-8 h-8 text-primary" />
            الإعدادات
          </h1>
          <p className="text-gray-500 mt-2 text-lg">إدارة إعدادات التطبيق والشركة</p>
        </div>

        {/* General Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden mb-6">
            <div className="h-1 bg-gradient-to-r from-primary to-indigo-400"></div>
            <CardContent className="p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-primary" />
                معلومات الشركة
              </h2>

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="appName" className="text-right block font-semibold">اسم التطبيق</Label>
                  <Input
                    id="appName"
                    value={appName}
                    onChange={(e) => setAppName(e.target.value)}
                    className="h-11 rounded-xl bg-white border-gray-200 text-right"
                    placeholder="اسم التطبيق"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="companyName" className="text-right block font-semibold">اسم الشركة</Label>
                  <Input
                    id="companyName"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="h-11 rounded-xl bg-white border-gray-200 text-right"
                    placeholder="اسم شركتك"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-right block font-semibold">البريد الإلكتروني</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-11 rounded-xl bg-white border-gray-200 text-right"
                      placeholder="البريد الإلكتروني"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-right block font-semibold">رقم الهاتف</Label>
                    <Input
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="h-11 rounded-xl bg-white border-gray-200 text-right"
                      placeholder="رقم الهاتف"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currency" className="text-right block font-semibold">العملة</Label>
                  <select
                    id="currency"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-white border border-gray-200 text-right focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="EGP">جنيه مصري (ج.م)</option>
                    <option value="SAR">ريال سعودي (ر.س)</option>
                    <option value="AED">درهم إماراتي (د.إ)</option>
                    <option value="KWD">دينار كويتي (د.ك)</option>
                  </select>
                </div>

                <div className="pt-4">
                  <Button className="w-full h-12 bg-primary hover:bg-primary/90 rounded-xl font-bold" onClick={handleSave}>
                    حفظ الإعدادات
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Display Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden mb-6">
            <div className="h-1 bg-gradient-to-r from-pink-400 to-rose-500"></div>
            <CardContent className="p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                {isDarkMode ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5 text-primary" />}
                الواجهة
              </h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-semibold text-gray-900">الوضع المظلم</p>
                    <p className="text-sm text-gray-500">تفعيل الوضع المظلم للتطبيق</p>
                  </div>
                  <button
                    onClick={() => setIsDarkMode(!isDarkMode)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${isDarkMode ? "bg-primary" : "bg-gray-300"}`}
                  >
                    <div
                      className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${isDarkMode ? "translate-x-6" : "translate-x-1"}`}
                    ></div>
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Notifications */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden mb-6">
            <div className="h-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
            <CardContent className="p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Bell className="w-5 h-5 text-primary" />
                التنبيهات والإشعارات
              </h2>

              <div className="space-y-3">
                {[
                  { label: "إشعارات المدفوعات المتأخرة", description: "تنبيهات للدفعات المستحقة" },
                  { label: "إشعارات إضافة عملاء جدد", description: "إخطار عند إضافة عميل جديد" },
                  { label: "تقرير يومي", description: "ملخص يومي للعمليات المالية" },
                  { label: "تقرير أسبوعي", description: "ملخص أسبوعي شامل" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <p className="font-semibold text-gray-900">{item.label}</p>
                      <p className="text-sm text-gray-500">{item.description}</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 rounded text-primary" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Security */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="border-gray-100 shadow-md rounded-2xl overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-emerald-400 to-green-500"></div>
            <CardContent className="p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                الأمان والخصوصية
              </h2>

              <div className="space-y-3">
                <Button variant="outline" className="w-full h-11 rounded-xl justify-start">
                  تغيير كلمة المرور
                </Button>
                <Button variant="outline" className="w-full h-11 rounded-xl justify-start">
                  محو جميع البيانات
                </Button>
                <Button variant="outline" className="w-full h-11 rounded-xl justify-start">
                  تصدير البيانات
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}
