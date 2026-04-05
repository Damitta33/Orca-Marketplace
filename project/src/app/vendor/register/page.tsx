"use client"

import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Hammer } from "lucide-react";

export default function VendorRegisterPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4 py-12">
        <Card className="w-full max-w-xl border-none shadow-2xl bg-white overflow-hidden">
          <div className="bg-primary p-8 flex flex-col items-center text-white">
             <Hammer className="h-10 w-10 mb-2" />
             <h2 className="font-headline text-3xl">Join the Collective</h2>
             <p className="text-sm opacity-70">Share your art with the world.</p>
          </div>
          <CardHeader className="pt-8">
            <CardTitle className="text-2xl font-bold">Create Vendor Account</CardTitle>
            <CardDescription>Start your journey as a premium wood artisan on Orca.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="storeName">Store Name</Label>
              <Input id="storeName" placeholder="e.g. Cedar &amp; Craft" className="rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">WhatsApp Phone Number</Label>
              <Input id="phone" placeholder="+20 100 000 0000" className="rounded-xl" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="email">Email address</Label>
              <Input id="email" type="email" placeholder="artisan@orca.com" className="rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" className="rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm">Confirm Password</Label>
              <Input id="confirm" type="password" className="rounded-xl" />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 pb-8">
            <Button className="w-full rounded-full h-12 text-lg" onClick={() => router.push('/vendor/subscription')}>
              Continue to Subscription
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Already have an account? <Link href="/vendor/login" className="text-primary font-semibold hover:underline">Sign In</Link>
            </p>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}