import type { Currency } from "@/lib/types/models";

export function formatCurrency(amount: number, currency: Currency = "PHP") {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
