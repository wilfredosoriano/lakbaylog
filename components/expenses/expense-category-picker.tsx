"use client";

import type { ExpenseCategory } from "@/lib/types/models";

const categories: ExpenseCategory[] = ["gas", "food", "toll", "parking", "hotel", "activity", "misc"];

export function ExpenseCategoryPicker({ value, onChange }: { value: ExpenseCategory; onChange: (value: ExpenseCategory) => void }) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {categories.map((category) => (
        <button key={category} type="button" onClick={() => onChange(category)} className={`rounded-2xl px-2 py-3 text-xs font-bold capitalize ${value === category ? "bg-brand text-white" : "bg-white/10 text-muted-copy"}`}>
          {category}
        </button>
      ))}
    </div>
  );
}
