import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, Lock, Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import logoFree from "@assets/Four2_Wardrobe_Horizontal_Free_1766519634668.jpg";

export default function BetaSignup() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [, setLocation] = useLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim() === "friends-beta") {
      setLocation("/onboarding");
    } else {
      setError("Invalid invite code. Access is currently restricted.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/20 p-4">
      <Card className="w-full max-w-md shadow-xl border-t-4 border-t-primary">
        <CardHeader className="space-y-4 text-center">
          <div className="mx-auto h-16 flex items-center mb-4">
             <img src={logoFree} alt="Four2 Logo" className="h-full object-contain" />
          </div>
          <CardTitle className="font-serif text-2xl">Private Beta Access</CardTitle>
          <CardDescription>
            Four2 Wardrobe is currently in invite-only beta. 
            Please enter your access code to begin your journey.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <div className="relative">
                <Key className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  type="text" 
                  placeholder="Enter invite code" 
                  className="pl-9"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    setError("");
                  }}
                />
              </div>
              {error && <p className="text-xs text-destructive font-medium flex items-center gap-1"><Lock className="h-3 w-3" /> {error}</p>}
            </div>
            <Button type="submit" className="w-full" size="lg">
              Unlock Access <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
          <div className="mt-6 text-center">
             <Link href="/">
               <a className="text-sm text-muted-foreground hover:text-primary underline underline-offset-4">Back to Home</a>
             </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
