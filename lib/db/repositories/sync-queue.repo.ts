import { db } from "@/lib/db/dexie";
import type { SyncQueueItem } from "@/lib/types/models";
import { createSyncQueueItem } from "@/lib/utils/sync";

export async function enqueueSync(
  recordType: SyncQueueItem["recordType"],
  recordId: string,
  operation: SyncQueueItem["operation"],
  payload: unknown,
) {
  const item = createSyncQueueItem(recordType, recordId, operation, payload);
  await db.syncQueue.put(item);
  return item;
}

export async function countPendingSyncItems() {
  return db.syncQueue.where("status").equals("queued").count();
}
