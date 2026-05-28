import { db } from "@/lib/db/dexie";
import type { AppSetting } from "@/lib/types/models";
import { nowIso } from "@/lib/utils/dates";

export async function getOrCreateSettings() {
  const existing = await db.settings.get("local");
  if (existing) return existing;

  const settings: AppSetting = {
    id: "local",
    theme: "dark",
    currency: "PHP",
    distanceUnit: "km",
    preferredVehicle: "Toyota Fortuner",
    updatedAt: nowIso(),
  };
  await db.settings.put(settings);
  return settings;
}
