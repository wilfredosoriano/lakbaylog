"use client";

import { useEffect } from "react";
import { countPendingSyncItems } from "@/lib/db/repositories/sync-queue.repo";
import { useOfflineStore } from "@/lib/stores/offline-store";

export function useOnlineStatus() {
  const isOnline = useOfflineStore((state) => state.isOnline);
  const setOnline = useOfflineStore((state) => state.setOnline);
  const setPendingSyncCount = useOfflineStore((state) => state.setPendingSyncCount);

  useEffect(() => {
    setOnline(navigator.onLine);
    countPendingSyncItems().then(setPendingSyncCount).catch(() => setPendingSyncCount(0));

    const handleOnline = () => {
      setOnline(true);
      countPendingSyncItems().then(setPendingSyncCount).catch(() => setPendingSyncCount(0));
    };
    const handleOffline = () => setOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [setOnline, setPendingSyncCount]);

  return isOnline;
}
