"use client"

import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { getVendors, type Vendor } from "@/services/store";
import { Users, BarChart3, TrendingUp, Settings2, ShieldCheck, ShieldAlert, Loader2, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminDashboard() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    getVendors().then((data) => {
      setVendors(data);
      setIsLoading(false);
    });
  }, []);

  const toggleVendorStatus = (id: string, currentStatus: string) => {
    setVendors(vendors.map(v => v.id === id ? { ...v, status: currentStatus === 'enabled' ? 'disabled' : 'enabled' } : v));
    toast({
      title: currentStatus === 'enabled' ? 'تم حظر التاجر' : 'تم تفعيل التاجر',
      description: "تم تحديث حالة التاجر بنجاح.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-secondary/10 text-right" dir="rtl">
      <Navbar />
      <main className="container mx-auto px-4 py-12 flex-1">
        <div className="flex items-center gap-4 mb-10 flex-row-reverse">
           <div className="bg-primary p-4 rounded-3xl"><Settings2 className="h-8 w-8 text-white" /></div>
           <div>
              <h1 className="font-headline text-4xl">إدارة المنصة</h1>
              <p className="text-muted-foreground">مراقبة نشاط السوق وإدارة بيانات التجار والتحقق من الهوية.</p>
           </div>
        </div>

        {/* Global Analytics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="border-none shadow-sm">
            <CardContent className="pt-6">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-1">إجمالي التجار</p>
              <div className="flex items-end justify-between flex-row-reverse">
                <h3 className="text-4xl font-headline font-bold">142</h3>
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">+12%</Badge>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="pt-6">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-1">المنتجات النشطة</p>
              <div className="flex items-end justify-between flex-row-reverse">
                <h3 className="text-4xl font-headline font-bold">1,842</h3>
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">+5%</Badge>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="pt-6">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-1">إجمالي الإيرادات</p>
              <div className="flex items-end justify-between flex-row-reverse">
                <h3 className="text-4xl font-headline font-bold">4,250 ج.م</h3>
                <span className="text-xs text-muted-foreground">من الاشتراكات</span>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="pt-6">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-1">تقييم المنصة</p>
              <div className="flex items-end justify-between flex-row-reverse">
                <h3 className="text-4xl font-headline font-bold">4.9</h3>
                <div className="flex text-amber-500">★★★★★</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Vendor Management Table */}
        <div className="bg-white rounded-[2rem] p-10 shadow-sm overflow-hidden">
          <div className="flex justify-between items-center mb-10 flex-row-reverse">
            <h2 className="font-headline text-3xl">دليل التجار</h2>
            <Button variant="outline" className="rounded-full">تصدير CSV</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead>
                <tr className="text-right text-xs uppercase tracking-[0.2em] font-bold text-muted-foreground border-b border-secondary">
                  <th className="pb-6 px-4">بيانات التاجر</th>
                  <th className="pb-6 px-4">رقم الواتساب</th>
                  <th className="pb-6 px-4">الاشتراك</th>
                  <th className="pb-6 px-4">المنتجات</th>
                  <th className="pb-6 px-4">الحالة</th>
                  <th className="pb-6 px-4 text-left">التحكم</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-secondary">
                {isLoading ? (
                  <tr><td colSpan={6} className="py-20 text-center"><Loader2 className="animate-spin h-10 w-10 mx-auto text-primary/30" /></td></tr>
                ) : vendors.map((vendor) => (
                  <tr key={vendor.id} className="group hover:bg-secondary/5 transition-all">
                    <td className="py-6 px-4">
                      <div className="flex items-center gap-4 flex-row-reverse">
                        <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center font-bold text-primary">
                          {vendor.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-lg">{vendor.name}</div>
                          <div className="text-sm text-muted-foreground">{vendor.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-6 px-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-3 w-3" />
                        {vendor.phone}
                      </div>
                    </td>
                    <td className="py-6 px-4">
                       {vendor.isSubscribed ? (
                         <Badge className="bg-green-500 hover:bg-green-500 border-none flex items-center gap-1 w-fit flex-row-reverse">
                           <ShieldCheck className="h-3 w-3" /> الخطة الاحترافية
                         </Badge>
                       ) : (
                         <Badge variant="outline" className="text-muted-foreground flex items-center gap-1 w-fit flex-row-reverse">
                           الخطة المجانية
                         </Badge>
                       )}
                    </td>
                    <td className="py-6 px-4 text-lg font-headline">{vendor.totalProducts} قطعة</td>
                    <td className="py-6 px-4">
                      <div className={`flex items-center gap-2 text-sm font-medium flex-row-reverse ${vendor.status === 'enabled' ? 'text-green-600' : 'text-destructive'}`}>
                         <div className={`h-2 w-2 rounded-full ${vendor.status === 'enabled' ? 'bg-green-500' : 'bg-destructive'}`} />
                         {vendor.status === 'enabled' ? 'نشط' : 'محظور'}
                      </div>
                    </td>
                    <td className="py-6 px-4 text-left">
                       <div className="flex items-center justify-start gap-3">
                          <Switch 
                            checked={vendor.status === 'enabled'} 
                            onCheckedChange={() => toggleVendorStatus(vendor.id, vendor.status)}
                            className="data-[state=checked]:bg-green-500"
                          />
                          <span className="text-xs font-bold text-muted-foreground uppercase">{vendor.status === 'enabled' ? 'مفعل' : 'معطل'}</span>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
