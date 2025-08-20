import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "League of Bullies — XL American Bully Stud Finder",
  description: "Premium registry and stud finder for XL American Bully breeders.",
  metadataBase: new URL("https://leagueofbullies.us"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <header className="border-b border-white/10 bg-navy/80 backdrop-blur sticky top-0 z-50">
          <div className="container-p flex items-center justify-between py-4">
            <Link href="/" className="flex items-center gap-3">
              <img src="/logo.svg" alt="League of Bullies" className="h-9 w-9" />
              <span className="text-xl font-semibold tracking-wide">League of Bullies</span>
            </Link>
            <nav className="flex items-center gap-6 text-sm">
              <Link href="/browse" className="hover:text-gold">Browse</Link>
              <Link href="/add-stud" className="hover:text-gold">Add Stud</Link>
              <a href="mailto:contact@leagueofbullies.us" className="hover:text-gold">Contact</a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="border-t border-white/10 mt-20">
          <div className="container-p py-10 text-sm text-white/70 flex flex-col md:flex-row justify-between gap-4">
            <p>© {new Date().getFullYear()} League of Bullies. All rights reserved.</p>
            <div className="flex gap-6">
              <Link className="hover:text-gold" href="/privacy">Privacy</Link>
              <Link className="hover:text-gold" href="/terms">Terms</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
