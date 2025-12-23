import { useState } from "react";
import { Link } from "wouter";
import { Check, Shield, Crown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import iconFree from "@assets/Four2_Icon_Free_1766519634656.png";
import iconGold from "@assets/Four2_Icon_Gold_1766519634665.png";
import iconPlatinum from "@assets/Four2_Icon_Plat_1766519634666.jpg";

export default function Subscription() {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16 space-y-4">
        <h1 className="font-serif text-4xl font-bold">Invest in Your Image</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Choose a plan that fits your lifestyle. Upgrade, downgrade, or cancel at any time.
        </p>
        
        <div className="flex items-center justify-center gap-4 mt-8">
          <span className={`text-sm ${!annual ? "font-bold" : "text-muted-foreground"}`}>Monthly</span>
          <Switch checked={annual} onCheckedChange={setAnnual} />
          <span className={`text-sm ${annual ? "font-bold" : "text-muted-foreground"}`}>
            Yearly <span className="text-accent text-xs">(Save 20%)</span>
          </span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 items-start">
        {/* Free Tier */}
        <Card className="relative overflow-hidden border-muted">
          <CardHeader className="text-center pb-8">
            <div className="mx-auto w-24 h-24 mb-4">
               <img src={iconFree} alt="Free" className="w-full h-full object-contain" />
            </div>
            <CardTitle>Essential</CardTitle>
            <CardDescription>For the casual gentleman</CardDescription>
            <div className="mt-4">
              <span className="text-3xl font-bold">$0</span>
              <span className="text-muted-foreground">/mo</span>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Basic outfit suggestions</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> 10-item digital wardrobe</li>
              <li className="flex items-center gap-2 text-muted-foreground"><Shield className="h-4 w-4" /> No rotation tracking</li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">Current Plan</Button>
          </CardFooter>
        </Card>

        {/* Gold Tier */}
        <Card className="relative overflow-hidden border-accent/50 shadow-lg scale-105 z-10 bg-card">
          <div className="absolute top-0 right-0 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
            POPULAR
          </div>
          <CardHeader className="text-center pb-8">
            <div className="mx-auto w-28 h-28 mb-4">
               <img src={iconGold} alt="Gold" className="w-full h-full object-contain" />
            </div>
            <CardTitle className="text-accent">Gold</CardTitle>
            <CardDescription>For the aspiring stylistic</CardDescription>
            <div className="mt-4">
              <span className="text-4xl font-bold text-foreground">${annual ? "29" : "39"}</span>
              <span className="text-muted-foreground">/mo</span>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-accent" /> Unlimited AI suggestions</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-accent" /> Full wardrobe digitization</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-accent" /> Rotation logic (10-day rule)</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-accent" /> Priority Support</li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button className="w-full bg-accent hover:bg-accent/90 text-white">Start Free Trial</Button>
          </CardFooter>
        </Card>

        {/* Platinum Tier */}
        <Card className="relative overflow-hidden border-muted">
          <CardHeader className="text-center pb-8">
            <div className="mx-auto w-24 h-24 mb-4">
               <img src={iconPlatinum} alt="Platinum" className="w-full h-full object-contain" />
            </div>
            <CardTitle>Platinum</CardTitle>
            <CardDescription>For the connoisseur</CardDescription>
            <div className="mt-4">
              <span className="text-3xl font-bold">${annual ? "79" : "99"}</span>
              <span className="text-muted-foreground">/mo</span>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Everything in Gold</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Human stylist review</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Bespoke tailoring concierge</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Early access to drops</li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">Contact Sales</Button>
          </CardFooter>
        </Card>
      </div>
      
      <div className="mt-16 text-center text-sm text-muted-foreground">
        <p>Beta users get 3 months of Gold tier for free. Use invite code 'friends-beta'.</p>
      </div>
    </div>
  );
}
