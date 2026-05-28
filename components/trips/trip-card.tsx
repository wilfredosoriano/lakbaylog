import Link from "next/link";
import type { Trip } from "@/lib/types/models";
import { formatDateRange } from "@/lib/utils/dates";
import { formatDistanceKm } from "@/lib/utils/distance";
import { StatusPill } from "@/components/ui/status-pill";

export function TripCard({ trip, stopCount }: { trip: Trip; stopCount: number }) {
  return (
    <Link href={`/trips/${trip.id}`} className="card block p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-black">{trip.title}</h2>
          <p className="mt-1 text-sm text-muted-copy">{formatDateRange(trip.startDate, trip.endDate)}</p>
          <p className="mt-2 text-xs font-semibold text-muted-copy">
            {stopCount} stops · {formatDistanceKm(trip.actualDistanceKm ?? trip.estimatedDistanceKm)}
          </p>
        </div>
        <StatusPill tone={trip.status === "completed" ? "blue" : trip.status === "planned" ? "yellow" : "green"}>{trip.status}</StatusPill>
      </div>
    </Link>
  );
}
