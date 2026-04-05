"use client"

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Check, Phone, ShieldCheck, Wallet } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

export default function SubscriptionPage() {
  const [step, setStep] = useState(1);
  const [isConfirming, setIsConfirming] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleConfirm = () => {
    setIsConfirming(true);
    setTimeout(() => {
      toast({
        title: "Payment Confirmed",
        description: "Your vendor account has been unlocked! Welcome to Orca.",
      });
      router.push("/vendor/dashboard");
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-16 flex justify-center items-center">
        <div className="max-w-2xl w-full">
          {step === 1 ? (
            <Card className="border-none shadow-2xl bg-white overflow-hidden">
              <div className="h-2 bg-primary w-full" />
              <CardHeader className="text-center pt-10">
                <ShieldCheck className="h-16 w-16 mx-auto text-primary mb-4" />
                <CardTitle className="font-headline text-4xl">Unlock Your Store</CardTitle>
                <CardDescription className="text-lg">
                  Gain access to the dashboard and start selling your masterpieces.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 px-10">
                <div className="bg-secondary/30 p-8 rounded-2xl">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h4 className="font-bold text-xl">Standard Vendor Plan</h4>
                      <p className="text-sm text-muted-foreground">Unlimited listings & direct WhatsApp sales</p>
                    </div>
                    <div className="text-3xl font-bold font-headline">$29<span className="text-sm font-normal">/mo</span></div>
                  </div>
                  <ul className="space-y-3">
                    {["Premium Storefront", "AI Product Description Assistant", "Sales Analytics", "24/7 Support"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
              <CardFooter className="px-10 pb-10">
                <Button size="lg" className="w-full rounded-full" onClick={() => setStep(2)}>
                  Upgrade Now
                </Button>
              </CardFooter>
            </Card>
          ) : (
            <Card className="border-none shadow-2xl bg-white overflow-hidden animate-in fade-in slide-in-from-bottom-4">
              <div className="h-2 bg-[#E60000] w-full" />
              <CardHeader className="text-center pt-10">
                <div className="flex justify-center mb-6">
                  <div className="bg-[#E60000] text-white p-4 rounded-3xl flex items-center gap-3">
                    <Wallet className="h-8 w-8" />
                    <span className="font-bold text-xl uppercase tracking-tighter">Vodafone Cash</span>
                  </div>
                </div>
                <CardTitle className="font-headline text-3xl">Payment Instructions</CardTitle>
                <CardDescription>
                  Follow these steps to complete your subscription
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8 px-10">
                <div className="space-y-4">
                  <div className="flex gap-4 items-start">
                    <div className="bg-secondary h-8 w-8 rounded-full flex items-center justify-center font-bold text-primary shrink-0">1</div>
                    <p className="pt-1">Dial <span className="font-bold font-code">*9#</span> on your mobile device.</p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="bg-secondary h-8 w-8 rounded-full flex items-center justify-center font-bold text-primary shrink-0">2</div>
                    <p className="pt-1">Choose <span className="font-bold">Send Money</span> and select <span className="font-bold">Vodafone Cash</span>.</p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="bg-secondary h-8 w-8 rounded-full flex items-center justify-center font-bold text-primary shrink-0">3</div>
                    <div>
                      <p className="pt-1">Enter the merchant number:</p>
                      <div className="flex items-center gap-2 mt-2 bg-secondary p-4 rounded-xl">
                        <Phone className="h-5 w-5 text-primary" />
                        <span className="font-bold text-xl tracking-widest">+20 100 000 0000</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="bg-secondary h-8 w-8 rounded-full flex items-center justify-center font-bold text-primary shrink-0">4</div>
                    <p className="pt-1">Enter amount <span className="font-bold">EGP 899.00</span> and confirm with your PIN.</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-4 px-10 pb-10">
                <Button 
                  size="lg" 
                  className="w-full rounded-full bg-primary" 
                  onClick={handleConfirm}
                  disabled={isConfirming}
                >
                  {isConfirming ? "Processing Transaction..." : "I have completed the payment"}
                </Button>
                <Button variant="ghost" className="text-muted-foreground" onClick={() => setStep(1)}>
                  Change Payment Method
                </Button>
              </CardFooter>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}