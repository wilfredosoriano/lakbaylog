import type { Expense, OdometerLog, Stop, Trip } from "@/lib/types/models";
import { StatCard } from "@/components/dashboard/stat-card";
import { calculateTotalExpenses, calculateTotalKm, calculateTripProgress } from "@/lib/utils/calculations";
import { formatCurrency } from "@/lib/utils/money";
import { formatDistanceKm } from "@/lib/utils/distance";

export function TripSummary({ trip, stops, expenses, odometerLogs }: { trip: Trip; stops: Stop[]; expenses: Expense[]; odometerLogs: OdometerLog[] }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      <StatCard label="Progress" value={`${calculateTripProgress(stops)}%`} />
      <StatCard label="Distance" value={formatDistanceKm(calculateTotalKm(odometerLogs) || trip.actualDistanceKm || trip.estimatedDistanceKm)} />
      <StatCard label="Expenses" value={formatCurrency(calculateTotalExpenses(expenses), trip.currency)} />
    </div>
  );
}
