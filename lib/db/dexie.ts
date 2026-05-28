import Dexie, { type Table } from "dexie";
import type { AppSetting, CheckLog, Expense, GasLog, Note, OdometerLog, Stop, SyncQueueItem, Trip } from "@/lib/types/models";

export class LakbayLogDB extends Dexie {
  trips!: Table<Trip, string>;
  stops!: Table<Stop, string>;
  checkLogs!: Table<CheckLog, string>;
  expenses!: Table<Expense, string>;
  gasLogs!: Table<GasLog, string>;
  odometerLogs!: Table<OdometerLog, string>;
  notes!: Table<Note, string>;
  settings!: Table<AppSetting, string>;
  syncQueue!: Table<SyncQueueItem, string>;

  constructor() {
    super("lakbaylog");

    this.version(1).stores({
      trips: "id, status, updatedAt, syncStatus, deletedAt",
      stops: "id, tripId, date, completed, sortOrder, syncStatus, deletedAt",
      checkLogs: "id, tripId, stopId, type, createdAt, syncStatus, deletedAt",
      expenses: "id, tripId, stopId, category, date, syncStatus, deletedAt",
      gasLogs: "id, tripId, expenseId, date, syncStatus, deletedAt",
      odometerLogs: "id, tripId, type, readingKm, date, syncStatus, deletedAt",
      notes: "id, tripId, stopId, updatedAt, syncStatus, deletedAt",
      settings: "id, updatedAt",
      syncQueue: "id, recordType, recordId, operation, status, createdAt",
    });
  }
}

export const db = new LakbayLogDB();
