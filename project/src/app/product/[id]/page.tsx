"use client"

import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Star, Heart, MessageCircle, Hammer, Clock, ShieldCheck, 
  Truck, PenTool, ChevronLeft, ChevronRight, Loader2
} from "lucide-react";
import { getProductById, type Product } from "@/services/store";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (id) {
      getProductById(id as string).then(data => {
        setProduct(data || null);
        setIsLoading(false);
      });
    }
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center">المنتج غير موجود</div>;
  }

  const message = `أهلاً، أنا مهتم بشراء ${product.name} المعروض في متجر أوركا بسعر ${product.price} جنيه.`;
  const whatsappUrl = `https://wa.me/${product.vendorPhone}?text=${encodeURIComponent(message)}`;

  return (
    <div className="min-h-screen flex flex-col bg-secondary/5 text-right" dir="rtl">
      <Navbar />
      <main className="container mx-auto px-4 py-12 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Product Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl bg-white border">
              <Image 
                src={product.images[activeImage]} 
                alt={product.name} 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-6 flex justify-center gap-3">
                {product.images.map((_, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`h-2.5 w-2.5 rounded-full transition-all ${activeImage === idx ? 'bg-primary w-8' : 'bg-white/50'}`}
                  />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-primary font-bold flex-row-reverse">
                 <Link href={`/vendor/${product.vendorId}`} className="hover:underline">{product.vendorName}</Link>
                 <ShieldCheck className="h-4 w-4" />
              </div>
              <h1 className="font-headline text-5xl md:text-6xl">{product.name}</h1>
              <div className="flex items-center gap-4 flex-row-reverse">
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="h-5 w-5 fill-amber-500" />
                  <span className="text-lg font-bold">{product.rating}</span>
                </div>
                <span className="text-muted-foreground">({product.reviewCount} تقييم من العملاء)</span>
                <Badge variant="outline" className="rounded-full">{product.category}</Badge>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2rem] shadow-sm space-y-6">
              <div className="flex items-baseline gap-4 flex-row-reverse">
                 <span className="text-4xl font-headline font-bold text-primary">{product.price} ج.م</span>
                 {product.originalPrice && (
                   <span className="text-xl text-muted-foreground line-through decoration-destructive/30">{product.originalPrice} ج.م</span>
                 )}
              </div>

              <div className="grid grid-cols-2 gap-6 py-6 border-y border-secondary">
                 <div className="flex items-center gap-3 justify-end">
                    <div className="text-right">
                       <p className="text-xs font-bold text-muted-foreground uppercase">نوع الخشب</p>
                       <p className="font-bold text-lg">{product.woodType}</p>
                    </div>
                    <div className="bg-secondary/30 p-3 rounded-2xl"><Hammer className="h-5 w-5 text-primary" /></div>
                 </div>
                 <div className="flex items-center gap-3 justify-end">
                    <div className="text-right">
                       <p className="text-xs font-bold text-muted-foreground uppercase">مدة التصنيع</p>
                       <p className="font-bold text-lg">{product.productionTime}</p>
                    </div>
                    <div className="bg-secondary/30 p-3 rounded-2xl"><Clock className="h-5 w-5 text-primary" /></div>
                 </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                 <Button 
                   size="lg" 
                   className="flex-1 rounded-full h-16 text-lg gap-3 shadow-xl"
                   onClick={() => window.open(whatsappUrl, '_blank')}
                 >
                   <MessageCircle className="h-6 w-6" />
                   اطلب عبر واتساب
                 </Button>
                 <Button 
                   size="lg" 
                   variant="outline" 
                   className="flex-1 rounded-full h-16 text-lg gap-3 border-primary/20"
                   onClick={() => toast({ title: "طلب تعديل خاص", description: "تم فتح نموذج الطلبات المخصصة."})}
                 >
                   <PenTool className="h-6 w-6" />
                   اطلب مقاس خاص
                 </Button>
                 <Button variant="outline" size="icon" className="h-16 w-16 rounded-full border-primary/10">
                   <Heart className="h-6 w-6" />
                 </Button>
              </div>
            </div>

            <div className="space-y-4">
               <h3 className="font-headline text-2xl">وصف القطعة</h3>
               <p className="text-muted-foreground text-lg leading-relaxed font-light">
                 {product.description}
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <Card className="border-none bg-primary/5">
                 <CardContent className="p-4 flex items-center gap-4 flex-row-reverse">
                   <Truck className="h-6 w-6 text-primary" />
                   <div className="text-right">
                      <p className="font-bold">شحن آمن للمنزل</p>
                      <p className="text-sm text-muted-foreground">توصيل خلال {product.deliveryTime}</p>
                   </div>
                 </CardContent>
               </Card>
               <Card className="border-none bg-primary/5">
                 <CardContent className="p-4 flex items-center gap-4 flex-row-reverse">
                   <ShieldCheck className="h-6 w-6 text-primary" />
                   <div className="text-right">
                      <p className="font-bold">ضمان أوركا</p>
                      <p className="text-sm text-muted-foreground">جودة الخشب والتشطيب مضمونة</p>
                   </div>
                 </CardContent>
               </Card>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="mt-24 space-y-12">
           <div className="flex justify-between items-center flex-row-reverse">
              <h2 className="font-headline text-4xl">آراء العملاء ({product.reviewCount})</h2>
              <Button variant="link" className="text-primary font-bold">اترك تقييماً</Button>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {product.reviews?.map(review => (
                <Card key={review.id} className="border-none shadow-sm">
                  <CardContent className="p-8 space-y-4">
                    <div className="flex justify-between items-center flex-row-reverse">
                      <div className="flex items-center gap-3 flex-row-reverse">
                         <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                           {review.userName.charAt(0)}
                         </div>
                         <div className="text-right">
                            <p className="font-bold">{review.userName}</p>
                            <p className="text-xs text-muted-foreground">{review.date}</p>
                         </div>
                      </div>
                      <div className="flex text-amber-500">
                        {Array.from({length: 5}).map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-amber-500' : 'text-secondary'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
                  </CardContent>
                </Card>
              ))}
           </div>
        </section>
      </main>
    </div>
  );
}