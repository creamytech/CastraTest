"use client";
import Link from "next/link";
import WaitlistDialog from "./WaitlistDialog";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-gold/20 bg-soft/80 backdrop-blur">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="h-serif text-xl"><span className="text-gold">Castra</span></span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#live-demo" className="hover:text-gold">Demo</a>
          <a href="/security" className="hover:text-gold">Security</a>
          <a href="#pricing" className="hover:text-gold">Pricing</a>
          <a href="#faq" className="hover:text-gold">FAQ</a>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <WaitlistDialog />
        </div>
      </div>
    </header>
  );
}
