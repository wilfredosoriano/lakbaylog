"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { BottomNav } from "@/components/app-shell/bottom-nav";
import { FloatingAddButton } from "@/components/app-shell/floating-add-button";
import { useOnlineStatus } from "@/lib/hooks/use-online-status";
import { seedSampleData } from "@/lib/db/seed";

export function AppShell({ children }: { children: React.ReactNode }) {
  useOnlineStatus();
  const pathname = usePathname();

  useEffect(() => {
    seedSampleData().catch(() => undefined);
  }, []);

  return (
    <div className="mx-auto min-h-dvh max-w-md overflow-hidden border-x border-white/5 bg-app/80 shadow-2xl">
      {children}
      <FloatingAddButton pathname={pathname} />
      <BottomNav />
    </div>
  );
}
