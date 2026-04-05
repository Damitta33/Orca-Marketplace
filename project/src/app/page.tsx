"use client"

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { getProducts, categories, type Product } from "@/services/store";
import { Search, Filter, Hammer, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function MarketplacePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [searchQuery, setSearchQuery] = useState("");
  const [year, setYear] = useState<string>("");

  useEffect(() => {
    getProducts().then((data) => {
      setProducts(data);
      setFilteredProducts(data);
    });
    setYear(new Date().getFullYear().toString());
  }, []);

  useEffect(() => {
    let result = products;
    if (activeCategory !== "الكل") {
      result = result.filter(p => p.category === activeCategory);
    }
    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    setFilteredProducts(result);
  }, [activeCategory, searchQuery, products]);

  return (
    <div className="flex flex-col min-h-screen text-right" dir="rtl">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[550px] flex items-center justify-center bg-[#4A3728] text-white overflow-hidden">
        <div className="absolute inset-0">
           <div className="w-full h-full bg-[url('https://picsum.photos/seed/luxurywood/1600/900')] bg-cover bg-center scale-105" />
           <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-1.5 rounded-full mb-6 border border-white/20">
             <Sparkles className="h-4 w-4 text-amber-400" />
             <span className="text-sm font-medium tracking-widest uppercase">سوق الأثاث الحرفي الفاخر</span>
          </div>
          <h1 className="font-headline text-5xl md:text-8xl mb-6 leading-tight">فخامة الخشب <br/>بأيدي مصرية</h1>
          <p className="font-body text-lg md:text-2xl font-light opacity-80 mb-10 max-w-2xl mx-auto leading-relaxed">
            نجمع لك أمهر صناع الأثاث في مصر. من دمياط إلى منزلك، قطع فنية تدوم لأجيال.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
             <Button size="lg" className="rounded-full h-14 px-12 text-lg bg-white text-primary hover:bg-white/90 shadow-2xl">تصفح المجموعات</Button>
             <Button size="lg" variant="outline" className="rounded-full h-14 px-12 text-lg border-white text-white hover:bg-white/10 backdrop-blur">عن أوركا</Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16 flex-1">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col md:flex-row-reverse md:items-center justify-between gap-8">
            <div className="flex flex-col gap-4">
              <h2 className="font-headline text-3xl">استكشف حسب الفئة</h2>
              <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide flex-row-reverse">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={activeCategory === category ? "default" : "outline"}
                    className="rounded-full px-8 py-6 h-auto text-base font-bold transition-all shadow-sm hover:shadow-md"
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            <div className="relative w-full md:w-96 group">
              <Search className="absolute right-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input 
                placeholder="ابحث عن صالون، مطبخ، أو تحفة..." 
                className="pr-14 h-16 rounded-3xl border-muted-foreground/10 bg-white text-right text-lg shadow-sm focus:shadow-xl transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-secondary/50">
               <div className="bg-secondary/20 h-20 w-20 rounded-full flex items-center justify-center mx-auto mb-6">
                 <Filter className="h-10 w-10 text-muted-foreground" />
               </div>
               <h3 className="font-headline text-3xl mb-3">لا توجد نتائج مطابقة</h3>
               <p className="text-muted-foreground text-lg max-w-sm mx-auto font-light">
                 جرب استخدام كلمات بحث مختلفة أو تغيير الفئة المختارة.
               </p>
               <Button variant="link" className="mt-4 text-primary font-bold" onClick={() => setActiveCategory("الكل")}>عرض جميع المنتجات</Button>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background py-24 border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 text-right">
            <div className="col-span-1 md:col-span-2 space-y-8">
              <div className="flex items-center gap-3 justify-end">
                <span className="font-headline text-4xl font-bold tracking-tighter">ORCA</span>
                <Hammer className="h-8 w-8 text-primary" />
              </div>
              <p className="text-background/60 font-light text-xl max-w-md leading-relaxed ml-auto">
                أوركا هو مجتمع رقمي لأفخر ورش الأثاث اليدوي في مصر. 
                نحن هنا لضمان وصول الجودة المصرية الأصيلة لكل بيت يقدر الفن.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-8 uppercase text-xs tracking-[0.3em] text-primary">الأقسام</h4>
              <ul className="space-y-6 text-background/50 text-lg">
                <li><Link href="#" className="hover:text-background transition-colors">صالونات كلاسيك</Link></li>
                <li><Link href="#" className="hover:text-background transition-colors">غرف نوم مودرن</Link></li>
                <li><Link href="#" className="hover:text-background transition-colors">أنتيكات نادرة</Link></li>
                <li><Link href="#" className="hover:text-background transition-colors">أعمال يدوية</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-8 uppercase text-xs tracking-[0.3em] text-primary">الدعم والخصوصية</h4>
              <ul className="space-y-6 text-background/50 text-lg">
                <li><Link href="#" className="hover:text-background transition-colors">سياسة الحرفيين</Link></li>
                <li><Link href="#" className="hover:text-background transition-colors">اتفاقية البيع</Link></li>
                <li><Link href="#" className="hover:text-background transition-colors">تواصل معنا</Link></li>
                <li><Link href="/vendor/login" className="text-white font-bold underline underline-offset-8">سجل كحرفي</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/5 mt-24 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-background/30 font-light">
            <p>&copy; {year || '2024'} منصة أوركا للأثاث الفاخر. جميع الحقوق محفوظة.</p>
            <div className="flex gap-8">
               <Link href="#">إنستجرام</Link>
               <Link href="#">فيسبوك</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
