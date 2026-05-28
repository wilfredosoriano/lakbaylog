import type { Expense, GasLog, OdometerLog, Stop } from "@/lib/types/models";

export function calculateTotalExpenses(expenses: Expense[]) {
  return expenses.filter((expense) => !expense.deletedAt).reduce((sum, expense) => sum + expense.amount, 0);
}

export function calculateTotalKm(logs: OdometerLog[]) {
  const activeLogs = logs.filter((log) => !log.deletedAt).sort((a, b) => a.date.localeCompare(b.date));
  const start = activeLogs.find((log) => log.type === "start");
  const end = [...activeLogs].reverse().find((log) => log.type === "end" || log.type === "checkpoint");

  if (!start || !end) return 0;
  return Math.max(0, end.readingKm - start.readingKm);
}

export function calculateTripProgress(stops: Stop[]) {
  const activeStops = stops.filter((stop) => !stop.deletedAt);
  if (activeStops.length === 0) return 0;
  const completed = activeStops.filter((stop) => stop.completed).length;
  return Math.round((completed / activeStops.length) * 100);
}

export function calculateFuelEfficiency(totalKm: number, gasLogs: GasLog[]) {
  const liters = gasLogs.filter((log) => !log.deletedAt).reduce((sum, log) => sum + log.liters, 0);
  if (liters <= 0) return 0;
  return Number((totalKm / liters).toFixed(1));
}

export function calculateDistanceVariance(estimatedKm?: number, actualKm?: number) {
  if (!estimatedKm || !actualKm) return null;
  return {
    differenceKm: actualKm - estimatedKm,
    percentOfEstimate: Math.round((actualKm / estimatedKm) * 100),
  };
}
