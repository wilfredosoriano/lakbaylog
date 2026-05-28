import type { Expense } from "@/lib/types/models";
import { formatCurrency } from "@/lib/utils/money";

export function ExpenseCard({ expense }: { expense: Expense }) {
  return (
    <div className="card flex items-center justify-between gap-3 p-4">
      <div>
        <p className="text-sm font-black">{expense.merchant || expense.category}</p>
        <p className="text-xs text-muted-copy">{expense.date} · {expense.category}</p>
      </div>
      <p className="font-black">{formatCurrency(expense.amount, expense.currency)}</p>
    </div>
  );
}
