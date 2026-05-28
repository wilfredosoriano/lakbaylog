"use client";

import { useLiveQuery } from "dexie-react-hooks";
import Link from "next/link";
import { InstallBanner } from "@/components/dashboard/install-banner";
import { OfflineStatusCard } from "@/components/dashboard/offline-status-card";
import { OngoingTripCard } from "@/components/dashboard/ongoing-trip-card";
import { StatCard } from "@/components/dashboard/stat-card";
import { SafeArea } from "@/components/app-shell/safe-area";
import { TripCard } from "@/components/trips/trip-card";
import { db } from "@/lib/db/dexie";
import { calculateTotalExpenses, calculateTotalKm, calculateTripProgress } from "@/lib/utils/calculations";
import { formatCurrency } from "@/lib/utils/money";
import { formatDistanceKm } from "@/lib/utils/distance";

export default function HomePage() {
  const trips = useLiveQuery(() => db.trips.orderBy("updatedAt").reverse().toArray(), [], []).filter((trip) => !trip.deletedAt);
  const stops = useLiveQuery(() => db.stops.toArray(), [], []).filter((stop) => !stop.deletedAt);
  const expenses = useLiveQuery(() => db.expenses.toArray(), [], []).filter((expense) => !expense.deletedAt);
  const odometerLogs = useLiveQuery(() => db.odometerLogs.toArray(), [], []).filter((log) => !log.deletedAt);
  const ongoing = trips.find((trip) => trip.status === "ongoing") ?? trips[0];
  const activeStops = ongoing ? stops.filter((stop) => stop.tripId === ongoing.id) : [];

  return (
    <SafeArea>
      <header className="mb-5">
        <p className="text-sm text-muted-copy">Good morning,</p>
        <h1 className="text-3xl font-black">Juan</h1>
      </header>

      <section className="mb-5 rounded-[2rem] bg-[linear-gradient(135deg,rgba(47,206,122,.26),rgba(7,19,24,.18)),url('/hero.svg')] bg-cover bg-center p-5">
        <p className="max-w-48 text-2xl font-black leading-tight">Let&apos;s explore the world.</p>
      </section>

      <div className="space-y-4">
        {ongoing ? <OngoingTripCard trip={ongoing} progress={calculateTripProgress(activeStops)} /> : null}
        <div className="grid grid-cols-2 gap-3">
          <StatCard label="Total KM Traveled" value={formatDistanceKm(calculateTotalKm(odometerLogs))} accent="Offline saved" />
          <StatCard label="Total Expenses" value={formatCurrency(calculateTotalExpenses(expenses))} accent="Local database" />
        </div>
        <OfflineStatusCard />
        <InstallBanner />
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-black">Upcoming Trips</h2>
            <Link href="/trips" className="text-sm font-bold text-brand">View all</Link>
          </div>
          <div className="space-y-3">
            {trips.slice(0, 2).map((trip) => (
              <TripCard key={trip.id} trip={trip} stopCount={stops.filter((stop) => stop.tripId === trip.id).length} />
            ))}
          </div>
        </section>
      </div>
    </SafeArea>
  );
}
