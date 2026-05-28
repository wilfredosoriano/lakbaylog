"use client";

import { create } from "zustand";
import type { ExpenseCategory } from "@/lib/types/models";

interface ExpenseState {
  categoryFilter: ExpenseCategory | "all";
  setCategoryFilter: (category: ExpenseState["categoryFilter"]) => void;
}

export const useExpenseStore = create<ExpenseState>((set) => ({
  categoryFilter: "all",
  setCategoryFilter: (categoryFilter) => set({ categoryFilter }),
}));
