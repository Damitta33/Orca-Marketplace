"use client"

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Camera, Save, MapPin, Globe, Instagram, Facebook, Layout, Image as ImageIcon, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function VendorProfilePage() {
  const { toast } = useToast();
  const [profile, setProfile] = useState({
    name: "ورشة أبناء الشريف للأثاث",
    bio: "نحن ورشة عائلية متخصصة في صناعة الصالونات والغرف الكلاسيكية منذ عام 1990.",
    story: "قصتنا بدأت مع الجد شريف الذي علمنا سر مهنة النجارة والتشطيب الفني الرفيع. نحن اليوم نمزج بين أصالة دمياط والتصاميم الحديثة لنقدم قطعاً فنية تفتخر بها في منزلك.",
    location: "دمياط، المنطقة الصناعية",
    phone: "201000000000",
    instagram: "@sharif_furniture",
    facebook: "SharifFurnitureEG",
    logoUrl: "https://picsum.photos/seed/workshop/200/200",
    bannerUrl: "https://picsum.photos/seed/woodshop/1200/400"
  });

  const handleSave = () => {
    toast({
      title: "تم حفظ التعديلات",
      description: "تم تحديث هوية ورشتك بنجاح على المنصة.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-secondary/10 text-right" dir="rtl">
      <Navbar />
      <main className="container mx-auto px-4 py-12 flex-1">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="flex justify-between items-end flex-row-reverse">
             <div>
               <h1 className="font-headline text-4xl mb-2">تخصيص واجهة المتجر</h1>
               <p className="text-muted-foreground">صمم كيف يرى العملاء ورشتك وقصة حرفتك.</p>
             </div>
             <div className="flex gap-4">
                <Button variant="outline" className="rounded-full px-8 h-12 border-primary/20">معاينة المتجر العام</Button>
                <Button className="rounded-full px-8 h-12 gap-2 shadow-lg" onClick={handleSave}>
                  <Save className="h-4 w-4" /> حفظ الهوية
                </Button>
             </div>
          </div>
          
          <div className="grid gap-12">
            {/* Banner & Logo Section */}
            <div className="space-y-4">
              <Label className="text-lg font-bold">بانر المتجر واللوجو</Label>
              <Card className="border-none shadow-sm overflow-hidden bg-white">
                <div className="h-64 bg-secondary relative group cursor-pointer">
                   <img src={profile.bannerUrl} alt="Banner" className="w-full h-full object-cover" />
                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                     <div className="flex flex-col items-center text-white">
                       <ImageIcon className="h-10 w-10 mb-2" />
                       <span className="font-bold">تغيير صورة البانر (1200x400)</span>
                     </div>
                   </div>
                   
                   <div className="absolute -bottom-12 right-10">
                     <div className="h-32 w-32 rounded-[2.5rem] bg-white p-2 shadow-2xl relative group/logo cursor-pointer">
                       <div className="h-full w-full rounded-[2rem] bg-secondary flex items-center justify-center overflow-hidden">
                         <img src={profile.logoUrl} alt="Workshop Logo" className="object-cover w-full h-full" />
                         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/logo:opacity-100 transition-opacity flex items-center justify-center">
                           <Camera className="text-white h-8 w-8" />
                         </div>
                       </div>
                     </div>
                   </div>
                </div>
                <div className="h-20" />
              </Card>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <Card className="border-none shadow-sm">
                  <CardHeader className="border-b border-secondary/50">
                    <CardTitle className="font-headline text-2xl text-right">المعلومات الأساسية</CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <div className="space-y-2">
                      <Label>اسم الورشة / المعرض التجاري</Label>
                      <Input value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} className="text-right text-lg font-bold h-14" />
                    </div>
                    <div className="space-y-2">
                      <Label>نبذة مختصرة (تظهر تحت الاسم)</Label>
                      <Input value={profile.bio} onChange={e => setProfile({...profile, bio: e.target.value})} className="text-right h-14" />
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2 justify-end"><BookOpen className="h-4 w-4" /> قصة الحرفي (Story)</Label>
                      <Textarea rows={6} value={profile.story} onChange={e => setProfile({...profile, story: e.target.value})} className="text-right leading-relaxed" placeholder="تحدث عن بداياتك، شغفك بالخشب، وفلسفة عملك..." />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-8">
                <Card className="border-none shadow-sm">
                  <CardHeader className="border-b border-secondary/50">
                    <CardTitle className="font-headline text-2xl text-right">بيانات التواصل</CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 space-y-6">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2 justify-end"><MapPin className="h-4 w-4" /> مقر الورشة بالتفصيل</Label>
                      <Input value={profile.location} onChange={e => setProfile({...profile, location: e.target.value})} className="text-right" />
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2 justify-end"><Phone className="h-4 w-4" /> رقم واتساب الأعمال</Label>
                      <Input value={profile.phone} className="text-right font-bold" />
                    </div>
                    <div className="space-y-4 pt-4 border-t">
                      <div className="relative">
                        <Instagram className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input value={profile.instagram} className="pr-10 text-right" placeholder="Instagram Username" />
                      </div>
                      <div className="relative">
                        <Facebook className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input value={profile.facebook} className="pr-10 text-right" placeholder="Facebook Page ID" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}