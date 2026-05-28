import { db } from "@/lib/db/dexie";
import { createExpense } from "@/lib/db/repositories/expenses.repo";
import { createOdometerLog } from "@/lib/db/repositories/logs.repo";
import { createStop } from "@/lib/db/repositories/stops.repo";
import { createTrip } from "@/lib/db/repositories/trips.repo";

export async function seedSampleData() {
  const existing = (await db.trips.toArray()).filter((trip) => !trip.deletedAt).length;
  if (existing > 0) return;

  const trip = await createTrip({
    title: "North Luzon Loop",
    description: "Mountains, heritage towns, coastal drives, and food stops.",
    startDate: "2025-05-20",
    endDate: "2025-05-27",
    status: "ongoing",
    currency: "PHP",
    origin: "Manila",
    destination: "Pagudpud",
    estimatedDistanceKm: 1300,
  });

  const stops = [
    ["Manila", "Manila", "destination"],
    ["San Fernando, La Union", "San Fernando", "stopover"],
    ["Vigan City", "Vigan City", "destination"],
    ["Laoag", "Laoag", "stopover"],
    ["Pagudpud", "Pagudpud", "destination"],
  ] as const;

  for (const [index, stop] of stops.entries()) {
    await createStop({
      tripId: trip.id,
      title: stop[0],
      locationName: stop[1],
      date: `2025-05-${20 + index}`,
      type: stop[2],
      sortOrder: index + 1,
      estimatedDistanceFromPreviousKm: index === 0 ? 0 : 260,
    });
  }

  await createExpense({ tripId: trip.id, category: "gas", amount: 2150, currency: "PHP", date: "2025-05-20", merchant: "Shell Gas Station", liters: 38.5, odometerKm: 45230 });
  await createExpense({ tripId: trip.id, category: "food", amount: 320, currency: "PHP", date: "2025-05-22", merchant: "Starbucks" });
  await createExpense({ tripId: trip.id, category: "hotel", amount: 2300, currency: "PHP", date: "2025-05-23", merchant: "Vigan Heritage Inn" });
  await createOdometerLog({ tripId: trip.id, type: "start", readingKm: 45230, date: "2025-05-20" });
  await createOdometerLog({ tripId: trip.id, type: "checkpoint", readingKm: 46484, date: "2025-05-26" });
}
