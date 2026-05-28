"use client";

import { create } from "zustand";
import type { Currency } from "@/lib/types/models";

interface SettingsState {
  currency: Currency;
  preferredVehicle: string;
  setCurrency: (currency: Currency) => void;
  setPreferredVehicle: (vehicle: string) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  currency: "PHP",
  preferredVehicle: "Toyota Fortuner",
  setCurrency: (currency) => set({ currency }),
  setPreferredVehicle: (preferredVehicle) => set({ preferredVehicle }),
}));
