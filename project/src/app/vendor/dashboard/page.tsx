"use client"

import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { 
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter 
} from "@/components/ui/dialog";
import { 
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue 
} from "@/components/ui/select";
import { 
  Plus, Trash2, Edit, Sparkles, Package, ShoppingCart, 
  DollarSign, Loader2, Phone, Image as ImageIcon, Video, 
  Clock, Truck, Hammer, Tag, Store, BarChart3, Eye, Heart, TrendingUp, BadgeCheck,
  Star, Users
} from "lucide-react";
import { getProducts, categories, woodTypes, type Product, type WoodType, type Vendor, getVendors } from "@/services/store";
import { generateProductDescription } from "@/ai/flows/ai-powered-product-description-assistant-flow";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

export default function VendorDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    originalPrice: "",
    description: "",
    category: "صالونات",
    woodType: "زان" as WoodType,
    productionTime: "7 أيام",
    deliveryTime: "3 أيام",
    isInStock: true,
    keywords: "",
    whatsapp: ""
  });
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsData, vendorsData] = await Promise.all([
          getProducts(),
          getVendors()
        ]);
        setProducts(productsData);
        if (vendorsData.length > 0) {
          setVendor(vendorsData[0]);
        }
      } catch (error) {
        console.error("Error loading dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleGenerateAiDescription = async () => {
    if (!newProduct.name || !newProduct.keywords) {
      toast({
        title: "بيانات ناقصة",
        description: "يرجى تقديم اسم المنتج وبعض الكلمات المفتاحية أولاً.",
        variant: "destructive"
      });
      return;
    }

    setIsAiLoading(true);
    try {
      const result = await generateProductDescription({
        productName: newProduct.name,
        keywords: newProduct.keywords.split(",").map(k => k.trim()),
        attributes: [newProduct.woodType, `مدة التصنيع: ${newProduct.productionTime}`],
        length: "medium"
      });
      setNewProduct({ ...newProduct, description: result.description });
      toast({ title: "تم الإنشاء بنجاح", description: "تم صياغة وصف احترافي لمنتجك." });
    } catch (error) {
      toast({ title: "فشل الذكاء الاصطناعي", description: "تعذر إنشاء الوصف.", variant: "destructive" });
    } finally {
      setIsAiLoading(false);
    }
  };

  const stats = [
    { label: "مشاهدات المتجر", value: vendor?.analytics?.views ?? "0", icon: Eye, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "تم تفضيله", value: vendor?.analytics?.favorites ?? "0", icon: Heart, color: "text-red-600", bg: "bg-red-50" },
    { label: "طلبات واتساب", value: vendor?.analytics?.clicks ?? "0", icon: TrendingUp, color: "text-green-600", bg: "bg-green-50" },
    { label: "تقييم المتجر", value: vendor?.rating ?? "0.0", icon: Star, color: "text-amber-600", bg: "bg-amber-50" }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-secondary/10 text-right" dir="rtl">
      <Navbar />
      <main className="container mx-auto px-4 py-8 flex-1">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2 flex-row-reverse">
               <h1 className="font-headline text-4xl">لوحة تحكم الحرفيين</h1>
               {vendor?.isStarSeller && (
                 <BadgeCheck className="h-8 w-8 text-primary fill-primary/20" />
               )}
            </div>
            <p className="text-muted-foreground">مرحباً {vendor?.name || 'أيها الحرفي'}، إليك ملخص نشاط ورشتك اليوم.</p>
          </div>
          <div className="flex gap-4">
            <Link href="/vendor/profile">
               <Button variant="outline" className="rounded-full px-6 gap-2 border-primary/20">
                 <Store className="h-4 w-4" /> تخصيص المتجر
               </Button>
            </Link>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="rounded-full px-8 py-6 text-lg gap-2 shadow-lg">
                  <Plus className="h-6 w-6" /> إضافة قطعة فنية
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto text-right">
                <DialogHeader>
                  <DialogTitle className="font-headline text-3xl text-right">إضافة منتج جديد للكتالوج</DialogTitle>
                </DialogHeader>
                <div className="grid gap-8 py-6">
                  <div className="space-y-4">
                    <Label className="text-lg font-bold">صور وفيديو المنتج</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="aspect-square border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-secondary/30 transition-colors">
                        <ImageIcon className="h-8 w-8 text-muted-foreground" />
                        <span className="text-xs">إضافة صور (حتى 10)</span>
                      </div>
                      <div className="aspect-square border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-secondary/30 transition-colors">
                        <Video className="h-8 w-8 text-muted-foreground" />
                        <span className="text-xs">فيديو التصنيع (MP4)</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">اسم المنتج</Label>
                      <Input id="name" placeholder="مثال: صالون مذهب كلاسيك" className="text-right" value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">الفئة</Label>
                      <Select value={newProduct.category} onValueChange={(v) => setNewProduct({...newProduct, category: v as any})}>
                        <SelectTrigger dir="rtl"><SelectValue placeholder="اختر الفئة" /></SelectTrigger>
                        <SelectContent>
                          {categories.filter(c => c !== "الكل").map(cat => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="price">سعر البيع (ج.م)</Label>
                      <Input id="price" type="number" placeholder="0.00" className="text-right font-bold" value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="originalPrice">السعر الأصلي (للخصم)</Label>
                      <Input id="originalPrice" type="number" placeholder="0.00" className="text-right text-muted-foreground" value={newProduct.originalPrice} onChange={(e) => setNewProduct({...newProduct, originalPrice: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="woodType">نوع الخشب</Label>
                      <Select value={newProduct.woodType} onValueChange={(v) => setNewProduct({...newProduct, woodType: v as any})}>
                        <SelectTrigger dir="rtl"><SelectValue placeholder="اختر النوع" /></SelectTrigger>
                        <SelectContent>
                          {woodTypes.map(type => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2 justify-end"><Clock className="h-4 w-4" /> مدة التصنيع</Label>
                      <Input placeholder="مثال: 15 يوم" className="text-right" value={newProduct.productionTime} onChange={(e) => setNewProduct({...newProduct, productionTime: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2 justify-end"><Truck className="h-4 w-4" /> مدة التسليم</Label>
                      <Input placeholder="مثال: 3 أيام" className="text-right" value={newProduct.deliveryTime} onChange={(e) => setNewProduct({...newProduct, deliveryTime: e.target.value})} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-2xl">
                    <div className="space-y-0.5 text-right">
                      <Label className="text-base">حالة التوفر (المخزون)</Label>
                      <p className="text-xs text-muted-foreground">هل المنتج متاح للطلب الفوري حالياً؟</p>
                    </div>
                    <Switch checked={newProduct.isInStock} onCheckedChange={(v) => setNewProduct({...newProduct, isInStock: v})} />
                  </div>

                  <div className="space-y-2">
                    <Label className="flex justify-between items-center">
                      <span className="flex items-center gap-2"><Hammer className="h-4 w-4" /> وصف المنتج الفني</span>
                      <Button variant="ghost" size="sm" className="text-primary gap-1" onClick={handleGenerateAiDescription} disabled={isAiLoading}>
                        {isAiLoading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                        وصف ذكي
                      </Button>
                    </Label>
                    <Textarea rows={6} placeholder="تحدث عن جودة التشطيب، نوع الدهان، والمتانة..." className="text-right leading-relaxed" value={newProduct.description} onChange={(e) => setNewProduct({...newProduct, description: e.target.value})} />
                  </div>
                </div>
                <DialogFooter className="gap-3">
                  <Button variant="outline" className="rounded-full w-full">حفظ كمسودة</Button>
                  <Button className="rounded-full w-full h-12 text-lg" onClick={() => toast({ title: "تم النشر!", description: "منتجك الآن متاح للجمهور."})}>نشر القطعة</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Advanced Analytics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
           {stats.map((stat, i) => {
             const Icon = stat.icon;
             return (
               <Card key={i} className="border-none shadow-sm">
                 <CardContent className="pt-6">
                   <div className="flex items-center gap-4 flex-row-reverse">
                     <div className={`${stat.bg} p-3 rounded-2xl`}>
                       <Icon className={`h-6 w-6 ${stat.color} ${stat.icon === Star ? 'fill-amber-500' : ''}`} />
                     </div>
                     <div className="text-right">
                       <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">{stat.label}</p>
                       <p className="text-3xl font-headline font-bold">{stat.value}</p>
                     </div>
                   </div>
                 </CardContent>
               </Card>
             );
           })}
        </div>

        {/* Product Table */}
        <div className="bg-white rounded-[2rem] p-8 shadow-sm">
          <div className="flex justify-between items-center mb-8 flex-row-reverse">
            <h2 className="font-headline text-2xl">إدارة الكتالوج</h2>
            <div className="flex gap-2">
              <Input placeholder="بحث في منتجاتك..." className="rounded-full w-64 text-right" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead>
                <tr className="border-b text-sm text-muted-foreground font-bold">
                  <th className="pb-4 px-4">المنتج</th>
                  <th className="pb-4 px-4 text-center">الإحصائيات</th>
                  <th className="pb-4 px-4 text-center">الخشب</th>
                  <th className="pb-4 px-4 text-center">الحالة</th>
                  <th className="pb-4 px-4 text-left">التحكم</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr><td colSpan={5} className="py-20 text-center"><Loader2 className="animate-spin h-8 w-8 mx-auto text-primary" /></td></tr>
                ) : products.map((product) => (
                  <tr key={product.id} className="border-b last:border-0 hover:bg-secondary/5 transition-colors">
                    <td className="py-6 px-4">
                      <div className="flex items-center gap-4 flex-row-reverse">
                        <div className="h-16 w-16 rounded-2xl bg-secondary relative overflow-hidden shrink-0 shadow-sm">
                          <img src={product.images[0]} alt="" className="object-cover w-full h-full" />
                        </div>
                        <div>
                          <div className="font-bold text-lg">{product.name}</div>
                          <div className="text-xs text-muted-foreground bg-secondary/50 px-2 py-0.5 rounded-full w-fit">{product.category}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-6 px-4">
                      <div className="flex flex-col items-center gap-1">
                         <div className="flex items-center gap-1 text-xs font-bold text-muted-foreground">
                            <span>{product.favoritesCount}</span>
                            <Heart className="h-3 w-3 fill-red-500/10" />
                         </div>
                         <div className="flex items-center gap-1 text-xs font-bold text-amber-600">
                            <span>{product.rating}</span>
                            <Star className="h-3 w-3 fill-amber-500" />
                         </div>
                      </div>
                    </td>
                    <td className="py-6 px-4 text-center">
                      <span className="text-sm font-medium">{product.woodType}</span>
                    </td>
                    <td className="py-6 px-4">
                      <div className={`flex items-center gap-2 text-xs font-bold justify-center flex-row-reverse ${product.isInStock ? 'text-green-600' : 'text-destructive'}`}>
                         <div className={`h-2 w-2 rounded-full ${product.isInStock ? 'bg-green-500' : 'bg-destructive'}`} />
                         {product.isInStock ? 'متاح' : 'غير متوفر'}
                      </div>
                    </td>
                    <td className="py-6 px-4 text-left">
                       <div className="flex justify-start gap-2">
                          <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10"><Edit className="h-4 w-4 text-primary" /></Button>
                          <Button variant="ghost" size="icon" className="rounded-full hover:bg-destructive/10"><Trash2 className="h-4 w-4 text-destructive" /></Button>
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
