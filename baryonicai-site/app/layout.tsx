import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  metadataBase: new URL("https://baryonicai.com"),
  title: "Baryonic AI — Applied Intelligence for Real-World Impact",
  description: "Baryonic AI builds practical AI systems that move the needle: automation, analytics, and intelligent interfaces for modern businesses.",
  keywords: ["Baryonic AI", "AI", "automation", "analytics", "ML"],
  openGraph: {
    title: "Baryonic AI",
    description: "Applied Intelligence for Real-World Impact",
    url: "https://baryonicai.com",
    siteName: "Baryonic AI",
    images: [{ url: "/brand.svg", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="border-b border-white/10">
          <div className="container flex items-center justify-between py-4">
            <Link href="/" className="flex items-center gap-3 font-semibold">
              <img src="/brand.svg" alt="Baryonic AI" className="h-8 w-8" />
              <span>Baryonic<span className="text-baryonic-400">AI</span></span>
            </Link>
            <nav className="flex items-center gap-6 text-sm text-white/80">
              <Link href="/services">Services</Link>
              <Link href="/research">Research</Link>
              <Link href="/careers">Careers</Link>
              <Link href="/contact" className="btn text-white">Contact</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="mt-20 border-t border-white/10">
          <div className="container py-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src="/brand.svg" alt="Baryonic AI" className="h-6 w-6 opacity-80" />
              <p className="text-white/60 text-sm">© {new Date().getFullYear()} Baryonic AI. All rights reserved.</p>
            </div>
            <div className="text-white/60 text-sm flex gap-4">
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
