"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";
import { SafeArea } from "@/components/app-shell/safe-area";
import { StatCard } from "@/components/dashboard/stat-card";
import { db } from "@/lib/db/dexie";
import { calculateTotalExpenses, calculateTotalKm } from "@/lib/utils/calculations";
import { formatCurrency } from "@/lib/utils/money";
import { formatDistanceKm } from "@/lib/utils/distance";

export default function CompletedPage() {
  const params = useParams<{ tripId: string }>();
  const trip = useLiveQuery(() => db.trips.get(params.tripId), [params.tripId]);
  const stops = useLiveQuery(() => db.stops.where("tripId").equals(params.tripId).toArray(), [params.tripId], []).filter((stop) => !stop.deletedAt);
  const expenses = useLiveQuery(() => db.expenses.where("tripId").equals(params.tripId).toArray(), [params.tripId], []);
  const odometerLogs = useLiveQuery(() => db.odometerLogs.where("tripId").equals(params.tripId).toArray(), [params.tripId], []);

  return (
    <SafeArea>
      <section className="rounded-[2rem] bg-[linear-gradient(135deg,rgba(247,183,49,.28),rgba(47,206,122,.16)),url('/hero.svg')] bg-cover bg-center p-6 text-center">
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-brand text-3xl">✓</div>
        <h1 className="mt-5 text-3xl font-black">Trip Completed!</h1>
        <p className="text-muted-copy">{trip?.title}</p>
      </section>
      <div className="mt-4 grid grid-cols-3 gap-3">
        <StatCard label="Distance" value={formatDistanceKm(calculateTotalKm(odometerLogs))} />
        <StatCard label="Expenses" value={formatCurrency(calculateTotalExpenses(expenses))} />
        <StatCard label="Stops" value={String(stops.length)} />
      </div>
      <Link href={`/trips/${params.tripId}`} className="button-primary mt-5 flex items-center justify-center">View Trip Summary</Link>
    </SafeArea>
  );
}
