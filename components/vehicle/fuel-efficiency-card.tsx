import type { GasLog } from "@/lib/types/models";
import { calculateFuelEfficiency } from "@/lib/utils/calculations";

export function FuelEfficiencyCard({ totalKm, gasLogs }: { totalKm: number; gasLogs: GasLog[] }) {
  const liters = gasLogs.reduce((sum, log) => sum + log.liters, 0);
  return (
    <section className="card p-4">
      <h2 className="font-black">Fuel Consumption</h2>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-muted-copy">Total Fuel</p>
          <p className="text-2xl font-black">{liters.toFixed(1)} L</p>
        </div>
        <div>
          <p className="text-sm text-muted-copy">Efficiency</p>
          <p className="text-2xl font-black">{calculateFuelEfficiency(totalKm, gasLogs)} km/L</p>
        </div>
      </div>
    </section>
  );
}
