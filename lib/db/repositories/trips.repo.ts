import { db } from "@/lib/db/dexie";
import type { Trip } from "@/lib/types/models";
import { nowIso } from "@/lib/utils/dates";
import { createId } from "@/lib/utils/ids";
import { enqueueSync } from "@/lib/db/repositories/sync-queue.repo";

export type TripInput = Pick<Trip, "title" | "startDate" | "endDate" | "status" | "currency"> &
  Partial<Pick<Trip, "description" | "origin" | "destination" | "estimatedDistanceKm" | "actualDistanceKm" | "coverImageUrl">>;

export async function createTrip(input: TripInput) {
  const timestamp = nowIso();
  const trip: Trip = {
    id: createId("trip"),
    createdAt: timestamp,
    updatedAt: timestamp,
    deletedAt: null,
    syncStatus: "pending",
    lastModified: timestamp,
    ...input,
  };

  await db.transaction("rw", db.trips, db.syncQueue, async () => {
    await db.trips.put(trip);
    await enqueueSync("trip", trip.id, "create", trip);
  });

  return trip;
}

export async function updateTrip(id: string, patch: Partial<Trip>) {
  const current = await db.trips.get(id);
  if (!current) throw new Error("Trip not found");
  const timestamp = nowIso();
  const next: Trip = { ...current, ...patch, id, updatedAt: timestamp, lastModified: timestamp, syncStatus: "pending" };

  await db.transaction("rw", db.trips, db.syncQueue, async () => {
    await db.trips.put(next);
    await enqueueSync("trip", id, "update", next);
  });

  return next;
}

export async function softDeleteTrip(id: string) {
  const timestamp = nowIso();
  return updateTrip(id, { deletedAt: timestamp });
}
