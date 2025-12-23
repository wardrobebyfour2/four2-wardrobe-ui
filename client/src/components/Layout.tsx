import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import logoFree from "@assets/Four2_Wardrobe_Horizontal_Free_1766519634668.jpg";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const isAuthPage = location === "/beta" || location === "/onboarding";

  return (
    <div className="min-h-screen bg-background font-sans text-foreground flex flex-col">
      {!isAuthPage && (
        <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/">
              <a className="flex items-center gap-3 group">
                <div className="h-8 flex items-center">
                  <img src={logoFree} alt="Four2 Wardrobe" className="h-full object-contain" />
                </div>
              </a>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link href="/stylist">
                <a className={cn("text-sm font-medium transition-colors hover:text-primary", location === "/stylist" ? "text-primary" : "text-muted-foreground")}>
                  AI Stylist
                </a>
              </Link>
              <Link href="/wardrobe">
                <a className={cn("text-sm font-medium transition-colors hover:text-primary", location === "/wardrobe" ? "text-primary" : "text-muted-foreground")}>
                  My Wardrobe
                </a>
              </Link>
              <Link href="/pricing">
                <a className={cn("text-sm font-medium transition-colors hover:text-primary", location === "/pricing" ? "text-primary" : "text-muted-foreground")}>
                  Membership
                </a>
              </Link>
            </nav>

            <div className="flex items-center gap-4">
              <Link href="/pricing">
                <a className="hidden sm:inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">
                  Upgrade
                </a>
              </Link>
              <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-xs font-serif font-bold border border-border">
                JD
              </div>
            </div>
          </div>
        </header>
      )}

      <main className="flex-1 flex flex-col">
        {children}
      </main>

      {!isAuthPage && (
        <footer className="border-t bg-muted/30 py-12">
          <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted-foreground">
            <p>&copy; 2024 Four2 Wardrobe. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground">Terms</a>
              <a href="#" className="hover:text-foreground">Privacy</a>
              <a href="#" className="hover:text-foreground">Contact</a>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
