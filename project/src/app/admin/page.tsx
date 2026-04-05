
"use client"

import { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, Settings2, ShieldCheck, 
  Loader2, Phone, Wallet, Eye, CheckCircle2, XCircle, Package, ShieldAlert, Home
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useUser, useCollection, useDoc, useFirestore } from "@/firebase";
import { doc, updateDoc, collection } from "firebase/firestore";

export default function SuperAdminDashboard() {
  const { user, loading: authLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  
  // Fetch the current user's profile to verify the 'admin' role
  const userProfileRef = useMemo(() => user ? doc(firestore!, "users", user.uid) : null, [user, firestore]);
  const { data: profile, loading: profileLoading } = useDoc(userProfileRef);

  // Fetch all vendors and subscription requests
  const vendorsQuery = useMemo(() => firestore ? collection(firestore, "vendors") : null, [firestore]);
  const { data: vendorsData, loading: vendorsLoading } = useCollection(vendorsQuery);

  const requestsQuery = useMemo(() => firestore ? collection(firestore, "subscriptionRequests") : null, [firestore]);
  const { data: subRequestsData, loading: requestsLoading } = useCollection(requestsQuery);

  const isAdmin = profile?.role === "admin";
  const isLoading = authLoading || profileLoading || vendorsLoading || requestsLoading;

  const toggleVendorStatus = (vendorId: string, currentStatus: string) => {
    if (!firestore) return;
    const newStatus = currentStatus === 'enabled' ? 'disabled' : 'enabled';
    const vendorRef = doc(firestore, "vendors", vendorId);
    
    updateDoc(vendorRef, { status: newStatus })
      .then(() => {
        toast({
          title: newStatus === 'enabled' ? 'تم تفعيل التاجر' : 'تم حظر التاجر',
          description: `تم تحديث حالة التاجر إلى ${newStatus === 'enabled' ? 'نشط' : 'محظور'} بنجاح.`,
        });
      })
      .catch((e) => {
        toast({ variant: "destructive", title: "خطأ", description: "ليس لديك صلاحية لتعديل بيانات التاجر." });
      });
  };

  const handleVerifySubscription = (requestId: string, vendorId: string) => {
    if (!firestore) return;
    const requestRef = doc(firestore, "subscriptionRequests", requestId);
    const vendorRef = doc(firestore, "vendors", vendorId);

    // Atomic update simulation (Client-side sequence)
    updateDoc(requestRef, { status: "verified" })
      .then(() => updateDoc(vendorRef, { isSubscribed: true }))
      .then(() => {
        toast({
          title: "تم توثيق الدفع",
          description: "تم تفعيل باقة التاجر الاحترافية بنجاح.",
        });
      });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground font-bold">جاري التحقق من الصلاحيات...</p>
        </div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-right p-4" dir="rtl">
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl max-w-md w-full text-center space-y-6 animate-in fade-in zoom-in-95">
           <div className="bg-destructive/10 h-24 w-24 rounded-full flex items-center justify-center mx-auto mb-4">
             <ShieldAlert className="h-12 w-12 text-destructive" />
           </div>
           <h1 className="font-headline text-3xl font-bold">عذراً، الوصول مرفوض</h1>
           <p className="text-muted-foreground leading-relaxed">
             ليس لديك الصلاحيات الكافية للوصول إلى لوحة الإدارة الشاملة. يرجى تسجيل الدخول بحساب المدير.
           </p>
           <div className="pt-6">
             <Link href="/">
               <Button className="rounded-full w-full h-12 gap-2 text-lg font-bold">
                 <Home className="h-5 w-5" />
                 العودة للرئيسية
               </Button>
             </Link>
           </div>
        </div>
      </div>
    );
  }

  const vendors = vendorsData || [];
  const subRequests = subRequestsData || [];
  const totalRevenue = vendors.filter(v => v.isSubscribed).length * 899;
  const totalProducts = vendors.reduce((acc, v) => acc + (v.totalProducts || 0), 0);

  return (
    <div className="min-h-screen flex flex-col bg-secondary/10 text-right" dir="rtl">
      <Navbar />
      <main className="container mx-auto px-4 py-12 flex-1">
        <div className="flex items-center gap-4 mb-10 flex-row-reverse">
           <div className="bg-primary p-4 rounded-3xl shadow-lg shadow-primary/20"><Settings2 className="h-8 w-8 text-white" /></div>
           <div>
              <h1 className="font-headline text-4xl font-bold">لوحة الإدارة الشاملة</h1>
              <p className="text-muted-foreground">مراقبة الإيرادات، توثيق اشتراكات فودافون كاش، وإدارة صلاحيات التجار مجاناً عبر Firestore.</p>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="border-none shadow-sm">
            <CardContent className="pt-6">
              <p className="text-sm font-bold text-muted-foreground uppercase mb-1">إجمالي الإيرادات</p>
              <div className="flex items-end justify-between flex-row-reverse">
                <h3 className="text-3xl font-headline font-bold text-primary">{totalRevenue} ج.م</h3>
                <Wallet className="h-8 w-8 text-primary/20" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="pt-6">
              <p className="text-sm font-bold text-muted-foreground uppercase mb-1">التجار النشطون</p>
              <div className="flex items-end justify-between flex-row-reverse">
                <h3 className="text-3xl font-headline font-bold">{vendors.length}</h3>
                <Users className="h-8 w-8 text-primary/20" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="pt-6">
              <p className="text-sm font-bold text-muted-foreground uppercase mb-1">إجمالي القطع</p>
              <div className="flex items-end justify-between flex-row-reverse">
                <h3 className="text-3xl font-headline font-bold">{totalProducts}</h3>
                <Package className="h-8 w-8 text-primary/20" />
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm">
            <CardContent className="pt-6">
              <p className="text-sm font-bold text-muted-foreground uppercase mb-1">طلبات معلقة</p>
              <div className="flex items-end justify-between flex-row-reverse">
                <h3 className="text-3xl font-headline font-bold">{subRequests.filter(r => r.status === 'pending').length}</h3>
                <Eye className="h-8 w-8 text-primary/20" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="vendors" className="space-y-8">
          <TabsList className="bg-white p-1 rounded-full border shadow-sm flex flex-row-reverse w-fit mx-auto md:mx-0">
            <TabsTrigger value="vendors" className="rounded-full px-8 data-[state=active]:bg-primary data-[state=active]:text-white">إدارة التجار</TabsTrigger>
            <TabsTrigger value="subscriptions" className="rounded-full px-8 data-[state=active]:bg-primary data-[state=active]:text-white">توثيق الاشتراكات</TabsTrigger>
          </TabsList>

          <TabsContent value="vendors">
            <div className="bg-white rounded-[2rem] p-10 shadow-sm overflow-hidden border">
              <h2 className="font-headline text-3xl font-bold mb-10">دليل تجار أوركا</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-right">
                  <thead>
                    <tr className="text-right text-xs uppercase tracking-widest font-bold text-muted-foreground border-b border-secondary">
                      <th className="pb-6 px-4">التاجر</th>
                      <th className="pb-6 px-4">واتساب</th>
                      <th className="pb-6 px-4">الاشتراك</th>
                      <th className="pb-6 px-4">الحالة</th>
                      <th className="pb-6 px-4 text-left">التحكم</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {vendors.map((vendor) => (
                      <tr key={vendor.id} className="group hover:bg-secondary/5 transition-all">
                        <td className="py-6 px-4">
                          <div className="flex items-center gap-4 flex-row-reverse">
                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center font-bold text-primary">
                              {vendor.name?.charAt(0)}
                            </div>
                            <div className="text-right">
                              <div className="font-bold">{vendor.name}</div>
                              <div className="text-xs text-muted-foreground">{vendor.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-6 px-4">
                          <div dir="ltr" className="text-sm font-bold text-muted-foreground flex items-center gap-1 justify-end">
                            <Phone className="h-3 w-3" /> {vendor.phone}
                          </div>
                        </td>
                        <td className="py-6 px-4">
                           <Badge variant={vendor.isSubscribed ? "default" : "outline"} className={vendor.isSubscribed ? "bg-green-500" : ""}>
                             {vendor.isSubscribed ? "بريميوم" : "مجانية"}
                           </Badge>
                        </td>
                        <td className="py-6 px-4">
                          <span className={vendor.status === 'enabled' ? 'text-green-600 font-bold' : 'text-destructive font-bold'}>
                            {vendor.status === 'enabled' ? 'نشط' : 'محظور'}
                          </span>
                        </td>
                        <td className="py-6 px-4 text-left">
                           <Switch 
                            checked={vendor.status === 'enabled'} 
                            onCheckedChange={() => toggleVendorStatus(vendor.id, vendor.status)}
                           />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="subscriptions">
            <div className="bg-white rounded-[2rem] p-10 shadow-sm border">
               <h2 className="font-headline text-3xl font-bold mb-10">طلبات الدفع المعلقة</h2>
               {subRequests.length > 0 ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                   {subRequests.map((request) => (
                     <Card key={request.id} className="overflow-hidden border-secondary">
                       <div className="aspect-[3/4] relative bg-secondary">
                          <img src={request.screenshotUrl} alt="Receipt" className="object-cover w-full h-full" />
                       </div>
                       <CardContent className="p-6 space-y-4">
                          <div className="text-right">
                             <p className="font-bold">{request.vendorName}</p>
                             <p className="text-sm text-muted-foreground">{request.date}</p>
                             <p className="text-primary font-bold text-xl">{request.amount} ج.م</p>
                          </div>
                          <div className="flex gap-2">
                             {request.status === 'pending' ? (
                               <>
                                 <Button className="flex-1 bg-green-600" onClick={() => handleVerifySubscription(request.id, request.vendorId)}>توثيق</Button>
                                 <Button variant="outline" className="flex-1 text-destructive">رفض</Button>
                               </>
                             ) : (
                               <Badge className="w-full justify-center bg-green-100 text-green-700 py-2">تم التوثيق</Badge>
                             )}
                          </div>
                       </CardContent>
                     </Card>
                   ))}
                 </div>
               ) : (
                 <div className="text-center py-20 text-muted-foreground">لا توجد طلبات معلقة</div>
               )}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
