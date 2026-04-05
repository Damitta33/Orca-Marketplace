"use client"

import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TreePine } from "lucide-react";

export default function VendorLoginPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-none shadow-2xl bg-white overflow-hidden">
          <div className="bg-primary p-8 flex flex-col items-center text-white">
             <TreePine className="h-10 w-10 mb-2" />
             <h2 className="font-headline text-3xl">Orca Artisan</h2>
             <p className="text-sm opacity-70">Welcome back, craftsman.</p>
          </div>
          <CardHeader className="pt-8">
            <CardTitle className="text-2xl font-bold">Sign In</CardTitle>
            <CardDescription>Enter your credentials to access your store.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input id="email" type="email" placeholder="master@wood.com" className="rounded-xl border-secondary" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="password">Password</Label>
                <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
              </div>
              <Input id="password" type="password" className="rounded-xl border-secondary" />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 pb-8">
            <Button className="w-full rounded-full h-12 text-lg" onClick={() => router.push('/vendor/dashboard')}>
              Enter Dashboard
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Don't have a store yet? <Link href="/vendor/register" className="text-primary font-semibold hover:underline">Register Now</Link>
            </p>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}