import { Link } from "wouter";
import { ArrowRight, Calendar, Shirt, Shield, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoFree from "@assets/Four2_Wardrobe_Horizontal_Free_1766519634668.jpg";

export default function Landing() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
           <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-primary/20 to-transparent" />
        </div>
        
        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground hover:bg-primary/80">
                Private Beta Now Open
              </div>
              <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-primary leading-[1.1]">
                The Art of Dressing, <br />
                <span className="text-accent">Digitized.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-[600px]">
                Four2 Wardrobe is your AI-powered stylist. We manage rotation, context, and etiquette so you never commit a sartorial sin.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/beta">
                  <Button size="lg" className="h-12 px-8 text-lg">
                    Request Access <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button size="lg" variant="outline" className="h-12 px-8 text-lg">
                    View Membership
                  </Button>
                </Link>
              </div>
              <p className="text-sm text-muted-foreground">
                Invite code required. Try <code className="bg-muted px-1 py-0.5 rounded">friends-beta</code>
              </p>
            </div>
            
            <div className="relative aspect-square md:aspect-[4/3] rounded-xl overflow-hidden shadow-2xl border bg-muted">
               <div className="absolute inset-0 bg-gradient-to-tr from-background to-muted flex items-center justify-center p-12">
                  <img src={logoFree} alt="Four2 Wardrobe" className="w-3/4 opacity-20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-card/90 backdrop-blur p-6 rounded-lg shadow-xl max-w-sm border border-accent/20">
                      <div className="flex items-center gap-3 mb-4">
                         <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                           <Smartphone className="h-5 w-5 text-primary" />
                         </div>
                         <div>
                           <h3 className="font-medium">Daily Suggestion</h3>
                           <p className="text-xs text-muted-foreground">08:00 AM • London</p>
                         </div>
                      </div>
                      <p className="text-sm italic text-muted-foreground mb-4">
                        "The temperature has dropped to 14°C. The grey flannel suit is appropriate. Remember: No sleeve rolls today."
                      </p>
                      <Button size="sm" className="w-full">Accept Outfit</Button>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-serif text-3xl md:text-4xl font-bold">Rules of Elegance</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our AI is trained on the immutable laws of menswear. It doesn't just match colors; it understands etiquette.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Calendar className="h-8 w-8 text-accent" />, 
                title: "Smart Rotation", 
                desc: "We track every wear. The 10-day rotation rule ensures your suits maintain their shape and longevity." 
              },
              { 
                icon: <Shirt className="h-8 w-8 text-accent" />, 
                title: "Context Aware", 
                desc: "Wedding in Como? Board meeting in New York? We adjust formality levels automatically." 
              },
              { 
                icon: <Shield className="h-8 w-8 text-accent" />, 
                title: "Sin Prevention", 
                desc: "Never wear brown shoes with a black tuxedo. Our locked system prompt prevents all cardinal sins." 
              }
            ].map((feature, i) => (
              <div key={i} className="bg-card p-8 rounded-xl border shadow-sm hover:shadow-md transition-shadow">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="font-serif text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logos/Trust */}
      <section className="py-16 border-y">
        <div className="container px-4 text-center">
          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-8">
            As seen in
          </p>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale">
            {/* Placeholders for logos */}
            {["GQ", "The Rake", "Esquire", "Monocle", "Vogue Man"].map((brand) => (
              <span key={brand} className="text-xl font-serif font-bold">{brand}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
