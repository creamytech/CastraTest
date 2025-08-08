import Link from "next/link";
import WaitlistDialog from "./WaitlistDialog";
export default function Footer() {
  return (
    <footer className="border-t border-gold/20 py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate">© {new Date().getFullYear()} Castra</div>
        <div className="flex items-center gap-6 text-sm">
          <Link href="/privacy" className="hover:text-gold">Privacy</Link>
          <Link href="/terms" className="hover:text-gold">Terms</Link>
          <Link href="/security" className="hover:text-gold">Security</Link>
        </div>
        <WaitlistDialog />
      </div>
    </footer>
  );
}
