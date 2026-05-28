"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ExpenseCategoryPicker } from "@/components/expenses/expense-category-picker";
import { db } from "@/lib/db/dexie";
import { createExpense } from "@/lib/db/repositories/expenses.repo";
import type { ExpenseCategory } from "@/lib/types/models";

export function ExpenseForm() {
  const router = useRouter();
  const trips = useLiveQuery(() => db.trips.toArray(), [], []).filter((trip) => !trip.deletedAt);
  const [tripId, setTripId] = useState("");
  const [category, setCategory] = useState<ExpenseCategory>("gas");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [merchant, setMerchant] = useState("");
  const [notes, setNotes] = useState("");
  const [liters, setLiters] = useState("");
  const [odometerKm, setOdometerKm] = useState("");
  const selectedTripId = tripId || trips[0]?.id || "";

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await createExpense({
      tripId: selectedTripId,
      category,
      amount: Number(amount),
      currency: "PHP",
      date,
      merchant,
      notes,
      liters: Number(liters) || undefined,
      odometerKm: Number(odometerKm) || undefined,
    });
    router.push("/expenses");
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <select className="field" value={selectedTripId} onChange={(event) => setTripId(event.target.value)} required>
        {trips.map((trip) => <option key={trip.id} value={trip.id}>{trip.title}</option>)}
      </select>
      <ExpenseCategoryPicker value={category} onChange={setCategory} />
      <input className="field" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="Amount" required />
      <input className="field" type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
      <input className="field" value={merchant} onChange={(event) => setMerchant(event.target.value)} placeholder="Merchant" />
      {category === "gas" ? (
        <div className="grid grid-cols-2 gap-3">
          <input className="field" inputMode="decimal" value={liters} onChange={(event) => setLiters(event.target.value)} placeholder="Liters" />
          <input className="field" inputMode="decimal" value={odometerKm} onChange={(event) => setOdometerKm(event.target.value)} placeholder="Odometer km" />
        </div>
      ) : null}
      <textarea className="field min-h-24 resize-none" value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Notes" />
      <button className="button-primary w-full" type="submit">Save Expense</button>
    </form>
  );
}
