"use client";

import { LogIn, LogOut } from "lucide-react";
import type { Stop } from "@/lib/types/models";
import { createCheckLog } from "@/lib/db/repositories/logs.repo";

export function CheckLogPanel({ stop }: { stop: Stop }) {
  return (
    <section className="card space-y-3 p-4">
      <h2 className="font-black">Stop Logs</h2>
      <div className="grid grid-cols-2 gap-3">
        <button className="button-primary flex items-center justify-center gap-2" onClick={() => void createCheckLog({ tripId: stop.tripId, stopId: stop.id, type: "check-in" })}>
          <LogIn size={18} /> Check-in
        </button>
        <button className="min-h-12 rounded-full bg-white/10 font-bold text-white" onClick={() => void createCheckLog({ tripId: stop.tripId, stopId: stop.id, type: "check-out" })}>
          <span className="inline-flex items-center gap-2"><LogOut size={18} /> Check-out</span>
        </button>
      </div>
    </section>
  );
}
