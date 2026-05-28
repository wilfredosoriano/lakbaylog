"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { FuelEfficiencyCard } from "@/components/vehicle/fuel-efficiency-card";
import { OdometerCard } from "@/components/vehicle/odometer-card";
import { SafeArea } from "@/components/app-shell/safe-area";
import { MobileHeader } from "@/components/app-shell/mobile-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { db } from "@/lib/db/dexie";
import { calculateDistanceVariance, calculateTotalKm } from "@/lib/utils/calculations";

export default function VehiclePage() {
  const trip = useLiveQuery(() => db.trips.where("status").equals("ongoing").first(), [], undefined);
  const logs = useLiveQuery(() => db.odometerLogs.toArray(), [], []).filter((log) => !log.deletedAt);
  const gasLogs = useLiveQuery(() => db.gasLogs.toArray(), [], []).filter((log) => !log.deletedAt);
  const totalKm = calculateTotalKm(logs);
  const variance = calculateDistanceVariance(trip?.estimatedDistanceKm, totalKm);

  return (
    <SafeArea>
      <MobileHeader title="Distance & Vehicle" />
      <div className="space-y-4">
        <OdometerCard logs={logs} />
        <StatCard label="Distance Comparison" value={variance ? `${variance.percentOfEstimate}%` : "No estimate"} accent={variance ? `${variance.differenceKm} km vs estimate` : "Add an estimated distance to your trip"} />
        <FuelEfficiencyCard totalKm={totalKm} gasLogs={gasLogs} />
        <section className="card p-4">
          <h2 className="font-black">Stopover Logs</h2>
          <div className="mt-3 space-y-2">
            {logs.map((log) => (
              <div key={log.id} className="flex justify-between text-sm">
                <span className="text-muted-copy">{log.date} · {log.type}</span>
                <span className="font-bold">{log.readingKm.toLocaleString()} km</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </SafeArea>
  );
}
