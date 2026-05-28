"use client";

import { ShieldCheck } from "lucide-react";
import { useOfflineStore } from "@/lib/stores/offline-store";

export function SyncStatusCard() {
  const pending = useOfflineStore((state) => state.pendingSyncCount);

  return (
    <section className="card flex items-center gap-4 p-4">
      <div className="grid size-12 place-items-center rounded-2xl bg-brand/15 text-brand">
        <ShieldCheck size={24} />
      </div>
      <div>
        <h2 className="font-black">Local-first data</h2>
        <p className="text-sm text-muted-copy">{pending} queued change{pending === 1 ? "" : "s"} ready for future backup.</p>
      </div>
    </section>
  );
}
