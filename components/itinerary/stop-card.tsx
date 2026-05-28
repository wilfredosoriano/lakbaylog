"use client";

import Link from "next/link";
import { Check, Circle, MapPin } from "lucide-react";
import type { Stop } from "@/lib/types/models";
import { toggleStopCompleted } from "@/lib/db/repositories/stops.repo";

export function StopCard({ stop }: { stop: Stop }) {
  return (
    <div className="flex gap-3">
      <button onClick={() => void toggleStopCompleted(stop.id)} className="mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-brand/50 bg-brand/10 text-brand" aria-label="Toggle stop completion">
        {stop.completed ? <Check size={18} /> : <Circle size={16} />}
      </button>
      <Link href={`/stops/${stop.id}`} className="card flex-1 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-brand">Day {stop.sortOrder} · {stop.date}</p>
            <h3 className="mt-1 font-black">{stop.title}</h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-muted-copy"><MapPin size={14} />{stop.locationName}</p>
          </div>
          <span className="rounded-full bg-white/10 px-2 py-1 text-[11px] font-bold text-muted-copy">{stop.type}</span>
        </div>
      </Link>
    </div>
  );
}
