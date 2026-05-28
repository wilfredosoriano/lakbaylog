"use client";

import { CloudOff, Cloud } from "lucide-react";
import { useOfflineStore } from "@/lib/stores/offline-store";

export function OfflineStatusCard() {
  const isOnline = useOfflineStore((state) => state.isOnline);
  const pending = useOfflineStore((state) => state.pendingSyncCount);
  const Icon = isOnline ? Cloud : CloudOff;

  return (
    <section className="card flex items-center gap-4 p-4">
      <div className="grid size-12 place-items-center rounded-2xl bg-brand/15 text-brand">
        <Icon size={24} />
      </div>
      <div>
        <h2 className="font-extrabold">{isOnline ? "Online and offline-ready" : "You're offline"}</h2>
        <p className="text-sm text-muted-copy">{pending} local change{pending === 1 ? "" : "s"} waiting for future sync.</p>
      </div>
    </section>
  );
}
