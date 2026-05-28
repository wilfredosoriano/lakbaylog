"use client";

import Link from "next/link";
import { useLiveQuery } from "dexie-react-hooks";
import { Plus } from "lucide-react";
import { ExpenseCard } from "@/components/expenses/expense-card";
import { SafeArea } from "@/components/app-shell/safe-area";
import { MobileHeader } from "@/components/app-shell/mobile-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { db } from "@/lib/db/dexie";
import { calculateFuelEfficiency, calculateTotalExpenses, calculateTotalKm } from "@/lib/utils/calculations";
import { formatCurrency } from "@/lib/utils/money";

export default function ExpensesPage() {
  const expenses = useLiveQuery(() => db.expenses.orderBy("date").reverse().toArray(), [], []).filter((expense) => !expense.deletedAt);
  const gasLogs = useLiveQuery(() => db.gasLogs.toArray(), [], []).filter((log) => !log.deletedAt);
  const odometerLogs = useLiveQuery(() => db.odometerLogs.toArray(), [], []).filter((log) => !log.deletedAt);
  const totalKm = calculateTotalKm(odometerLogs);

  return (
    <SafeArea>
      <MobileHeader title="Expenses" />
      <div className="space-y-4">
        <section className="card bg-brand/20 p-5">
          <p className="text-sm font-bold text-brand">Total Expenses</p>
          <p className="mt-1 text-4xl font-black">{formatCurrency(calculateTotalExpenses(expenses))}</p>
          <p className="text-sm text-muted-copy">For all locally saved trips</p>
        </section>
        <div className="grid grid-cols-2 gap-3">
          <StatCard label="Fuel Cost" value={formatCurrency(gasLogs.reduce((sum, log) => sum + log.cost, 0))} />
          <StatCard label="Fuel Efficiency" value={`${calculateFuelEfficiency(totalKm, gasLogs)} km/L`} />
        </div>
        <Link href="/expenses/new" className="button-primary flex items-center justify-center gap-2"><Plus size={18} /> Add Expense</Link>
        <section className="space-y-3">
          <h2 className="font-black">Recent Expenses</h2>
          {expenses.map((expense) => <ExpenseCard key={expense.id} expense={expense} />)}
        </section>
      </div>
    </SafeArea>
  );
}
