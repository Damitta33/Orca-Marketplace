import { PlaceHolderImages } from "@/lib/placeholder-images";

export type WoodType = "زان" | "آرو" | "سويد" | "موسكي" | "خشب طبيعي" | "أخرى";

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  photos?: string[];
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: typeof categories[number];
  images: string[];
  videoUrl?: string;
  vendorId: string;
  vendorName: string;
  vendorPhone: string;
  woodType: WoodType;
  productionTime: string;
  deliveryTime: string;
  isInStock: boolean;
  rating: number;
  reviewCount: number;
  favoritesCount: number;
  reviews?: Review[];
}

export interface Vendor {
  id: string;
  name: string;
  email: string;
  isSubscribed: boolean;
  status: "enabled" | "disabled";
  phone: string;
  totalProducts: number;
  logoUrl?: string;
  bannerUrl?: string;
  bio?: string;
  story?: string;
  workshopLocation?: string;
  rating: number;
  isStarSeller: boolean;
  analytics: {
    views: number;
    favorites: number;
    clicks: number;
  };
}

export interface SubscriptionRequest {
  id: string;
  vendorId: string;
  vendorName: string;
  amount: number;
  screenshotUrl: string;
  date: string;
  status: "pending" | "verified" | "rejected";
}

export const categories = [
  "الكل",
  "صالونات",
  "أنتيكات وتحف",
  "غرف نوم",
  "غرف أطفال",
  "ركن",
  "مطابخ",
  "أعمال يدوية خشبية"
] as const;

export const woodTypes: WoodType[] = ["زان", "آرو", "سويد", "موسكي", "خشب طبيعي", "أخرى"];

// Mock Data
const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "طاولة بلوط بسيطة",
    price: 3800,
    originalPrice: 4500,
    description: "طاولة من خشب البلوط المشطب بشكل جميل مع خطوط نظيفة ولمسة نهائية ناعمة.",
    category: "أعمال يدوية خشبية",
    images: [PlaceHolderImages[0].imageUrl],
    vendorId: "v1",
    vendorName: "أوك آند آيرون",
    vendorPhone: "201000000000",
    woodType: "آرو",
    productionTime: "7 أيام",
    deliveryTime: "3 أيام",
    isInStock: true,
    rating: 4.8,
    reviewCount: 24,
    favoritesCount: 156,
    reviews: [
      { id: "r1", userId: "u1", userName: "أحمد محمد", rating: 5, comment: "جودة ممتازة وتشطيب رائع جداً.", date: "2023-10-12" }
    ]
  },
  {
    id: "2",
    name: "كرسي جوز منحوت",
    price: 3200,
    description: "كرسي مريح منحوت يدوياً مصنوع من خشب الجوز الأسود الفاخر.",
    category: "أعمال يدوية خشبية",
    images: [PlaceHolderImages[1].imageUrl],
    vendorId: "v1",
    vendorName: "أوك آند آيرون",
    vendorPhone: "201000000000",
    woodType: "زان",
    productionTime: "10 أيام",
    deliveryTime: "5 أيام",
    isInStock: true,
    rating: 4.5,
    reviewCount: 12,
    favoritesCount: 89
  }
];

const MOCK_VENDORS: Vendor[] = [
  {
    id: "v1",
    name: "أوك آند آيرون",
    email: "oak@iron.com",
    isSubscribed: true,
    status: "enabled",
    phone: "+201000000000",
    totalProducts: 12,
    logoUrl: "https://picsum.photos/seed/logo1/200/200",
    bannerUrl: "https://picsum.photos/seed/banner1/1200/400",
    bio: "ورشة متخصصة في صناعة الأثاث الفاخر من الأخشاب الطبيعية.",
    story: "بدأنا كورشة صغيرة في قلب دمياط، والآن نصدر فننا لكل أنحاء العالم.",
    rating: 4.9,
    isStarSeller: true,
    analytics: {
      views: 1250,
      favorites: 450,
      clicks: 320
    }
  },
  {
    id: "v2",
    name: "ورشة دمياط الكبرى",
    email: "damietta@wood.com",
    isSubscribed: false,
    status: "enabled",
    phone: "+201112223334",
    totalProducts: 5,
    rating: 4.2,
    isStarSeller: false,
    analytics: {
      views: 450,
      favorites: 120,
      clicks: 80
    }
  }
];

const MOCK_SUB_REQUESTS: SubscriptionRequest[] = [
  {
    id: "sr1",
    vendorId: "v2",
    vendorName: "ورشة دمياط الكبرى",
    amount: 899,
    screenshotUrl: "https://picsum.photos/seed/receipt/400/600",
    date: "2024-03-20",
    status: "pending"
  }
];

export const getProducts = async (): Promise<Product[]> => {
  return MOCK_PRODUCTS;
};

export const getVendors = async (): Promise<Vendor[]> => {
  return MOCK_VENDORS;
};

export const getSubscriptionRequests = async (): Promise<SubscriptionRequest[]> => {
  return MOCK_SUB_REQUESTS;
};

export const getVendorById = async (id: string): Promise<Vendor | undefined> => {
  return MOCK_VENDORS.find(v => v.id === id);
};

export const getProductById = async (id: string): Promise<Product | undefined> => {
  return MOCK_PRODUCTS.find(p => p.id === id);
};
