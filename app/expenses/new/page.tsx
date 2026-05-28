import { SafeArea } from "@/components/app-shell/safe-area";
import { MobileHeader } from "@/components/app-shell/mobile-header";
import { ExpenseForm } from "@/components/expenses/expense-form";

export default function AddExpensePage() {
  return (
    <SafeArea>
      <MobileHeader title="Add Expense" backHref="/expenses" />
      <ExpenseForm />
    </SafeArea>
  );
}
