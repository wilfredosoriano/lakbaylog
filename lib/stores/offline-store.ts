"use client";

import { create } from "zustand";

interface OfflineState {
  isOnline: boolean;
  isInstallable: boolean;
  pendingSyncCount: number;
  setOnline: (value: boolean) => void;
  setInstallable: (value: boolean) => void;
  setPendingSyncCount: (count: number) => void;
}

export const useOfflineStore = create<OfflineState>((set) => ({
  isOnline: typeof navigator === "undefined" ? true : navigator.onLine,
  isInstallable: false,
  pendingSyncCount: 0,
  setOnline: (isOnline) => set({ isOnline }),
  setInstallable: (isInstallable) => set({ isInstallable }),
  setPendingSyncCount: (pendingSyncCount) => set({ pendingSyncCount }),
}));
