"use client";

import { calculateFuelEfficiency, calculateTotalExpenses, calculateTotalKm, calculateTripProgress } from "@/lib/utils/calculations";
import type { Expense, GasLog, OdometerLog, Stop } from "@/lib/types/models";

export function useTripCalculations(stops: Stop[], expenses: Expense[], odometerLogs: OdometerLog[], gasLogs: GasLog[]) {
  const totalExpenses = calculateTotalExpenses(expenses);
  const totalKm = calculateTotalKm(odometerLogs);
  const progress = calculateTripProgress(stops);
  const fuelEfficiency = calculateFuelEfficiency(totalKm, gasLogs);

  return { totalExpenses, totalKm, progress, fuelEfficiency };
}
