"use client";

import Link from "next/link";
import { useLiveQuery } from "dexie-react-hooks";
import { Plus } from "lucide-react";
import { SafeArea } from "@/components/app-shell/safe-area";
import { MobileHeader } from "@/components/app-shell/mobile-header";
import { TripCard } from "@/components/trips/trip-card";
import { EmptyState } from "@/components/ui/empty-state";
import { db } from "@/lib/db/dexie";

export default function TripsPage() {
  const trips = useLiveQuery(() => db.trips.toArray(), [], []).filter((trip) => !trip.deletedAt);
  const stops = useLiveQuery(() => db.stops.toArray(), [], []).filter((stop) => !stop.deletedAt);

  return (
    <SafeArea>
      <MobileHeader title="My Trips" />
      <div className="mb-4 flex gap-2 overflow-x-auto">
        {["All", "Ongoing", "Planned", "Completed"].map((filter) => (
          <span key={filter} className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-muted-copy">{filter}</span>
        ))}
      </div>
      {trips.length === 0 ? (
        <EmptyState
          title="No trips yet"
          body="Start your adventure by creating your first offline-first trip."
          action={<Link href="/trips/new" className="button-primary inline-flex items-center gap-2"><Plus size={18} /> Create Your First Trip</Link>}
        />
      ) : (
        <div className="space-y-3">
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} stopCount={stops.filter((stop) => stop.tripId === trip.id).length} />
          ))}
        </div>
      )}
    </SafeArea>
  );
}
