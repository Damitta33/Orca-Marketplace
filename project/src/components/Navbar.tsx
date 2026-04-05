
"use client"

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { TreePine, LayoutDashboard, LogIn, ShieldAlert } from "lucide-react";
import { usePathname } from "next/navigation";
import { useUser, useDoc, useFirestore } from "@/firebase";
import { doc } from "firebase/firestore";
import { useMemo } from "react";

export function Navbar() {
  const pathname = usePathname();
  const { user } = useUser();
  const firestore = useFirestore();

  // Secure role-check using client-side Firestore profile fetch (Free within Spark limits)
  const profileRef = useMemo(() => user ? doc(firestore!, "users", user.uid) : null, [user, firestore]);
  const { data: profile } = useDoc(profileRef);
  const isAdmin = profile?.role === "admin";

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md" dir="rtl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <TreePine className="h-6 w-6 text-primary" />
          <span className="font-headline text-2xl font-bold tracking-tight text-foreground uppercase">ORCA</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium flex-row-reverse">
          <Link href="/?category=صالونات" className="hover:text-primary transition-colors">الأثاث</Link>
          <Link href="/?category=أنتيكات وتحف" className="hover:text-primary transition-colors">الديكور</Link>
          
          {/* Real-time Role-Based Visibility */}
          {isAdmin && (
            <Link href="/admin" className={`flex items-center gap-1.5 font-bold transition-all px-4 py-1.5 rounded-full ${pathname === '/admin' ? 'bg-primary text-white shadow-lg' : 'text-primary hover:bg-primary/10'}`}>
              <ShieldAlert className="h-4 w-4" />
              <span>لوحة المدير</span>
            </Link>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Link href="/vendor/dashboard">
            <Button variant="ghost" size="sm" className="hidden sm:flex items-center gap-2" suppressHydrationWarning>
              <LayoutDashboard className="h-4 w-4" />
              لوحة التاجر
            </Button>
          </Link>
          {!user ? (
            <Link href="/vendor/login">
              <Button variant="default" size="sm" className="flex items-center gap-2 rounded-full px-5" suppressHydrationWarning>
                <LogIn className="h-4 w-4" />
                دخول
              </Button>
            </Link>
          ) : (
            <Button variant="outline" size="sm" className="rounded-full px-4" suppressHydrationWarning>
              {profile?.displayName || user.email?.split('@')[0]}
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
