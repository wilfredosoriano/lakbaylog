"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";
import { CheckCircle, Pencil, Route } from "lucide-react";
import { MobileHeader } from "@/components/app-shell/mobile-header";
import { SafeArea } from "@/components/app-shell/safe-area";
import { Timeline } from "@/components/itinerary/timeline";
import { StopForm } from "@/components/itinerary/stop-form";
import { TripSummary } from "@/components/trips/trip-summary";
import { db } from "@/lib/db/dexie";
import { softDeleteTrip, updateTrip } from "@/lib/db/repositories/trips.repo";
import { formatDateRange } from "@/lib/utils/dates";

export default function TripDetailsPage() {
  const params = useParams<{ tripId: string }>();
  const router = useRouter();
  const trip = useLiveQuery(() => db.trips.get(params.tripId), [params.tripId]);
  const stops = useLiveQuery(() => db.stops.where("tripId").equals(params.tripId).sortBy("sortOrder"), [params.tripId], []).filter((stop) => !stop.deletedAt);
  const expenses = useLiveQuery(() => db.expenses.where("tripId").equals(params.tripId).toArray(), [params.tripId], []).filter((expense) => !expense.deletedAt);
  const odometerLogs = useLiveQuery(() => db.odometerLogs.where("tripId").equals(params.tripId).toArray(), [params.tripId], []).filter((log) => !log.deletedAt);

  if (!trip || trip.deletedAt) return <SafeArea><MobileHeader title="Trip not found" backHref="/trips" /></SafeArea>;

  return (
    <SafeArea>
      <MobileHeader title={trip.title} subtitle={formatDateRange(trip.startDate, trip.endDate)} backHref="/trips" />
      <div className="space-y-4">
        <section className="card p-4">
          <div className="flex gap-2">
            <Link href={`/trips/${trip.id}/edit`} className="button-primary inline-flex flex-1 items-center justify-center gap-2"><Pencil size={18} /> Edit</Link>
            <Link href={`/trips/${trip.id}/timeline`} className="button-primary inline-flex flex-1 items-center justify-center gap-2"><Route size={18} /> Timeline</Link>
          </div>
          <button onClick={() => void updateTrip(trip.id, { status: "completed" })} className="mt-3 min-h-12 w-full rounded-full bg-white/10 font-bold">
            <span className="inline-flex items-center gap-2"><CheckCircle size={18} /> Mark Completed</span>
          </button>
          <button
            onClick={() => {
              void softDeleteTrip(trip.id).then(() => router.push("/trips"));
            }}
            className="mt-3 text-sm font-bold text-red-300"
          >
            Delete trip
          </button>
        </section>
        <TripSummary trip={trip} stops={stops} expenses={expenses} odometerLogs={odometerLogs} />
        <section className="card p-4">
          <h2 className="mb-3 font-black">Add itinerary stop</h2>
          <StopForm tripId={trip.id} nextSortOrder={stops.length + 1} />
        </section>
        <Timeline stops={stops} />
      </div>
    </SafeArea>
  );
}
