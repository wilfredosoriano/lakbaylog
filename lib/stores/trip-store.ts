"use client";

import { create } from "zustand";

interface TripState {
  activeTripId?: string;
  setActiveTripId: (tripId?: string) => void;
}

export const useTripStore = create<TripState>((set) => ({
  activeTripId: undefined,
  setActiveTripId: (activeTripId) => set({ activeTripId }),
}));
