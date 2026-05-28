import Link from "next/link";
import type { Trip } from "@/lib/types/models";
import { formatDateRange } from "@/lib/utils/dates";
import { StatusPill } from "@/components/ui/status-pill";

export function OngoingTripCard({ trip, progress }: { trip: Trip; progress: number }) {
  return (
    <Link href={`/trips/${trip.id}`} className="card block overflow-hidden p-4">
      <div className="rounded-3xl bg-[linear-gradient(135deg,rgba(47,206,122,.25),rgba(32,198,183,.09)),url('/hero.svg')] bg-cover bg-center p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold text-white/75">Ongoing Trip</p>
            <h2 className="mt-1 text-xl font-black">{trip.title}</h2>
            <p className="text-sm text-white/75">{formatDateRange(trip.startDate, trip.endDate)}</p>
          </div>
          <StatusPill>{trip.status}</StatusPill>
        </div>
        <div className="mt-5 h-2 rounded-full bg-white/15">
          <div className="h-full rounded-full bg-brand" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-2 text-right text-xs text-white/75">{progress}% Completed</p>
      </div>
    </Link>
  );
}
