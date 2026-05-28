"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

export function FloatingAddButton({ pathname }: { pathname: string }) {
  const href = pathname.startsWith("/expenses") ? "/expenses/new" : "/trips/new";

  if (pathname.includes("/new") || pathname.includes("/edit")) return null;

  return (
    <Link
      href={href}
      aria-label="Add"
      className="fixed bottom-[calc(env(safe-area-inset-bottom)+7.5rem)] right-[calc(50%-13rem)] z-20 grid size-14 place-items-center rounded-full bg-brand text-white shadow-2xl shadow-brand/30"
    >
      <Plus size={28} />
    </Link>
  );
}
