import { db } from "@/lib/db/dexie";
import type { Stop } from "@/lib/types/models";
import { nowIso } from "@/lib/utils/dates";
import { createId } from "@/lib/utils/ids";
import { enqueueSync } from "@/lib/db/repositories/sync-queue.repo";

export type StopInput = Pick<Stop, "tripId" | "title" | "locationName" | "date" | "type" | "sortOrder"> &
  Partial<Pick<Stop, "address" | "time" | "notes" | "estimatedDistanceFromPreviousKm" | "actualDistanceFromPreviousKm">>;

export async function createStop(input: StopInput) {
  const timestamp = nowIso();
  const stop: Stop = {
    id: createId("stop"),
    createdAt: timestamp,
    updatedAt: timestamp,
    deletedAt: null,
    syncStatus: "pending",
    lastModified: timestamp,
    completed: false,
    ...input,
  };

  await db.transaction("rw", db.stops, db.syncQueue, async () => {
    await db.stops.put(stop);
    await enqueueSync("stop", stop.id, "create", stop);
  });

  return stop;
}

export async function updateStop(id: string, patch: Partial<Stop>) {
  const current = await db.stops.get(id);
  if (!current) throw new Error("Stop not found");
  const timestamp = nowIso();
  const next: Stop = { ...current, ...patch, id, updatedAt: timestamp, lastModified: timestamp, syncStatus: "pending" };

  await db.transaction("rw", db.stops, db.syncQueue, async () => {
    await db.stops.put(next);
    await enqueueSync("stop", id, "update", next);
  });

  return next;
}

export async function toggleStopCompleted(id: string) {
  const current = await db.stops.get(id);
  if (!current) throw new Error("Stop not found");
  return updateStop(id, { completed: !current.completed, completedAt: current.completed ? undefined : nowIso() });
}

export async function softDeleteStop(id: string) {
  return updateStop(id, { deletedAt: nowIso() });
}
