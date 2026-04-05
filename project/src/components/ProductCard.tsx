"use client"

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { MessageCircle, Heart, Star, BadgeCheck, Clock, Hammer } from "lucide-react";
import type { Product } from "@/services/store";
import { Badge } from "./ui/badge";
import { useState } from "react";

export function ProductCard({ product }: { product: Product }) {
  const [isFavorite, setIsFavorite] = useState(false);
  
  const message = `أهلاً، أنا مهتم بشراء ${product.name} المعروض في متجر أوركا بسعر ${product.price} جنيه.`;
  const whatsappUrl = `https://wa.me/${product.vendorPhone}?text=${encodeURIComponent(message)}`;

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : null;

  return (
    <Card className="overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 bg-white group text-right flex flex-col h-full">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Link href={`/product/${product.id}`}>
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <Badge className="bg-white/90 backdrop-blur text-primary border-none shadow-sm font-bold">
            {product.category}
          </Badge>
          {discount && (
            <Badge className="bg-destructive text-white border-none shadow-lg animate-pulse font-bold">
              خصم {discount}%
            </Badge>
          )}
        </div>
        <button 
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-4 right-4 h-10 w-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-90"
        >
          <Heart className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} />
        </button>
        {!product.isInStock && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
            <Badge variant="destructive" className="text-lg px-6 py-2 rounded-full">نفذ من المخزن</Badge>
          </div>
        )}
      </div>
      <CardContent className="p-5 flex-1">
        <div className="flex justify-between items-start mb-2 flex-row-reverse">
          <Link href={`/product/${product.id}`} className="flex-1">
            <h3 className="font-headline text-xl text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <div className="flex flex-col items-end">
            <span className="font-bold text-xl text-primary">{product.price} ج.م</span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through decoration-destructive/50">{product.originalPrice} ج.م</span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 mb-3 text-amber-500 flex-row-reverse">
           <Star className="h-4 w-4 fill-amber-500" />
           <span className="text-sm font-bold">{product.rating}</span>
           <span className="text-xs text-muted-foreground">({product.reviewCount} تقييم)</span>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-4 text-[10px] font-bold uppercase tracking-tight text-muted-foreground flex-row-reverse">
           <div className="flex items-center gap-1 justify-end">
             <span>{product.woodType}</span>
             <Hammer className="h-3 w-3" />
           </div>
           <div className="flex items-center gap-1 justify-end">
             <span>تصنيع {product.productionTime}</span>
             <Clock className="h-3 w-3" />
           </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-primary/70 justify-end pt-2 border-t border-secondary">
          <Link href={`/vendor/${product.vendorId}`} className="font-bold hover:underline">{product.vendorName}</Link>
          <BadgeCheck className="h-4 w-4" />
        </div>
      </CardContent>
      <CardFooter className="p-5 pt-0 gap-2 flex-row-reverse">
        <Button 
          variant={product.isInStock ? "default" : "secondary"}
          className="flex-1 rounded-full h-12 shadow-md gap-2 font-bold"
          onClick={() => window.open(whatsappUrl, '_blank')}
          disabled={!product.isInStock}
        >
          <MessageCircle className="h-5 w-5" />
          اطلب عبر واتساب
        </Button>
      </CardFooter>
    </Card>
  );
}