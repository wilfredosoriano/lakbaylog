import { db } from "@/lib/db/dexie";
import type { CheckLog, OdometerLog } from "@/lib/types/models";
import { nowIso } from "@/lib/utils/dates";
import { createId } from "@/lib/utils/ids";
import { enqueueSync } from "@/lib/db/repositories/sync-queue.repo";

export async function createCheckLog(input: Pick<CheckLog, "tripId" | "stopId" | "type"> & Partial<Pick<CheckLog, "note">>) {
  const timestamp = nowIso();
  const log: CheckLog = {
    id: createId("check"),
    timestamp,
    createdAt: timestamp,
    updatedAt: timestamp,
    deletedAt: null,
    syncStatus: "pending",
    lastModified: timestamp,
    ...input,
  };
  await db.transaction("rw", db.checkLogs, db.syncQueue, async () => {
    await db.checkLogs.put(log);
    await enqueueSync("checkLog", log.id, "create", log);
  });
  return log;
}

export async function createOdometerLog(input: Pick<OdometerLog, "tripId" | "type" | "readingKm" | "date"> & Partial<Pick<OdometerLog, "stopId">>) {
  const timestamp = nowIso();
  const log: OdometerLog = {
    id: createId("odo"),
    createdAt: timestamp,
    updatedAt: timestamp,
    deletedAt: null,
    syncStatus: "pending",
    lastModified: timestamp,
    ...input,
  };
  await db.transaction("rw", db.odometerLogs, db.syncQueue, async () => {
    await db.odometerLogs.put(log);
    await enqueueSync("odometerLog", log.id, "create", log);
  });
  return log;
}
