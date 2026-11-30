import Link from "next/link";
import { Wallet } from "lucide-react";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" aria-label="FinTrack beranda" className={`inline-flex items-center gap-2.5 text-white ${compact ? "text-lg" : "text-xl"}`}>
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-graphite text-copper"><Wallet size={15} strokeWidth={1.6}/></span>
      <span className="font-semibold tracking-[-.055em]">FinTrack<span className="text-copper">.</span></span>
    </Link>
  );
}
