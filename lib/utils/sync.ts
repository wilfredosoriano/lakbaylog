import type { LocalRecord, SyncQueueItem } from "@/lib/types/models";
import { createId } from "@/lib/utils/ids";
import { nowIso } from "@/lib/utils/dates";

export function markRecordPending<T extends LocalRecord>(record: T): T {
  const timestamp = nowIso();
  return {
    ...record,
    updatedAt: timestamp,
    lastModified: timestamp,
    syncStatus: "pending",
  };
}

export function createSyncQueueItem(
  recordType: SyncQueueItem["recordType"],
  recordId: string,
  operation: SyncQueueItem["operation"],
  payload: unknown,
): SyncQueueItem {
  const timestamp = nowIso();

  return {
    id: createId("sync"),
    recordType,
    recordId,
    operation,
    status: "queued",
    payload,
    attempts: 0,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function excludeSoftDeleted<T extends { deletedAt?: string | null }>(records: T[]) {
  return records.filter((record) => !record.deletedAt);
}
