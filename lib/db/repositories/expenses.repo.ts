import { db } from "@/lib/db/dexie";
import type { Expense, GasLog } from "@/lib/types/models";
import { nowIso } from "@/lib/utils/dates";
import { createId } from "@/lib/utils/ids";
import { enqueueSync } from "@/lib/db/repositories/sync-queue.repo";

export type ExpenseInput = Pick<Expense, "tripId" | "category" | "amount" | "currency" | "date"> &
  Partial<Pick<Expense, "stopId" | "merchant" | "notes">> & {
    liters?: number;
    odometerKm?: number;
  };

export async function createExpense(input: ExpenseInput) {
  const timestamp = nowIso();
  const expense: Expense = {
    id: createId("expense"),
    createdAt: timestamp,
    updatedAt: timestamp,
    deletedAt: null,
    syncStatus: "pending",
    lastModified: timestamp,
    isGasExpense: input.category === "gas",
    ...input,
  };

  await db.transaction("rw", db.expenses, db.gasLogs, db.syncQueue, async () => {
    await db.expenses.put(expense);
    await enqueueSync("expense", expense.id, "create", expense);

    if (expense.isGasExpense && input.liters) {
      const gasLog: GasLog = {
        id: createId("gas"),
        tripId: expense.tripId,
        expenseId: expense.id,
        liters: input.liters,
        cost: expense.amount,
        odometerKm: input.odometerKm,
        date: expense.date,
        stationName: expense.merchant,
        createdAt: timestamp,
        updatedAt: timestamp,
        deletedAt: null,
        syncStatus: "pending",
        lastModified: timestamp,
      };
      await db.gasLogs.put(gasLog);
      await enqueueSync("gasLog", gasLog.id, "create", gasLog);
    }
  });

  return expense;
}

export async function softDeleteExpense(id: string) {
  const current = await db.expenses.get(id);
  if (!current) throw new Error("Expense not found");
  const timestamp = nowIso();
  const next = { ...current, deletedAt: timestamp, updatedAt: timestamp, lastModified: timestamp, syncStatus: "pending" as const };
  await db.transaction("rw", db.expenses, db.syncQueue, async () => {
    await db.expenses.put(next);
    await enqueueSync("expense", id, "delete", next);
  });
}
