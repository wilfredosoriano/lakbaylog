export type SyncStatus = "local" | "synced" | "pending" | "conflict";
export type TripStatus = "planned" | "ongoing" | "completed" | "archived";
export type Currency = "PHP" | "USD";

export interface LocalRecord {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
  syncStatus: SyncStatus;
  lastModified: string;
}

export interface Trip extends LocalRecord {
  title: string;
  description?: string;
  startDate: string;
  endDate?: string;
  status: TripStatus;
  coverImageUrl?: string;
  origin?: string;
  destination?: string;
  estimatedDistanceKm?: number;
  actualDistanceKm?: number;
  currency: Currency;
}

export type StopType = "destination" | "stopover" | "gas" | "food" | "lodging";

export interface Stop extends LocalRecord {
  tripId: string;
  title: string;
  locationName: string;
  address?: string;
  date: string;
  time?: string;
  type: StopType;
  sortOrder: number;
  completed: boolean;
  completedAt?: string;
  notes?: string;
  estimatedDistanceFromPreviousKm?: number;
  actualDistanceFromPreviousKm?: number;
}

export type ExpenseCategory = "gas" | "food" | "toll" | "parking" | "hotel" | "activity" | "misc";

export interface Expense extends LocalRecord {
  tripId: string;
  stopId?: string;
  category: ExpenseCategory;
  amount: number;
  currency: Currency;
  date: string;
  merchant?: string;
  notes?: string;
  isGasExpense: boolean;
}

export interface CheckLog extends LocalRecord {
  tripId: string;
  stopId: string;
  type: "check-in" | "check-out";
  timestamp: string;
  note?: string;
}

export interface GasLog extends LocalRecord {
  tripId: string;
  expenseId?: string;
  liters: number;
  cost: number;
  odometerKm?: number;
  date: string;
  stationName?: string;
}

export interface OdometerLog extends LocalRecord {
  tripId: string;
  type: "start" | "checkpoint" | "end";
  readingKm: number;
  date: string;
  stopId?: string;
}

export interface Note extends LocalRecord {
  tripId: string;
  stopId?: string;
  body: string;
}

export interface AppSetting {
  id: string;
  theme: "dark";
  currency: Currency;
  distanceUnit: "km";
  preferredVehicle?: string;
  pwaInstallDismissedAt?: string;
  updatedAt: string;
}

export interface SyncQueueItem {
  id: string;
  recordType: "trip" | "stop" | "checkLog" | "expense" | "gasLog" | "odometerLog" | "note" | "setting";
  recordId: string;
  operation: "create" | "update" | "delete";
  status: "queued" | "processing" | "failed" | "done";
  payload: unknown;
  attempts: number;
  lastError?: string;
  createdAt: string;
  updatedAt: string;
}
