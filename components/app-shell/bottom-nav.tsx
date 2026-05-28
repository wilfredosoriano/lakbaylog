"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Car, Home, Luggage, ReceiptText, Settings } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/trips", label: "Trips", icon: Luggage },
  { href: "/expenses", label: "Expenses", icon: ReceiptText },
  { href: "/vehicle", label: "Vehicle", icon: Car },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="safe-bottom fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md border-t border-white/10 bg-[#08161c]/95 px-3 pt-2 backdrop-blur-xl">
      <div className="grid grid-cols-5 gap-1">
        {items.map((item) => {
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link key={item.href} href={item.href} className={cn("flex flex-col items-center gap-1 rounded-2xl px-1 py-2 text-[11px] text-muted-copy", active && "text-brand")}>
              <Icon size={19} strokeWidth={active ? 2.7 : 2} />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
