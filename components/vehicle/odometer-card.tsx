import type { OdometerLog } from "@/lib/types/models";
import { calculateTotalKm } from "@/lib/utils/calculations";
import { formatDistanceKm } from "@/lib/utils/distance";

export function OdometerCard({ logs }: { logs: OdometerLog[] }) {
  const sorted = [...logs].sort((a, b) => a.date.localeCompare(b.date));
  const start = sorted.find((log) => log.type === "start");
  const current = [...sorted].reverse()[0];

  return (
    <section className="card p-4">
      <h2 className="font-black">Odometer</h2>
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-muted-copy">Start</p>
          <p className="text-xl font-black">{formatDistanceKm(start?.readingKm)}</p>
        </div>
        <div>
          <p className="text-muted-copy">Current</p>
          <p className="text-xl font-black">{formatDistanceKm(current?.readingKm)}</p>
        </div>
      </div>
      <p className="mt-5 text-sm text-muted-copy">Total Distance</p>
      <p className="text-3xl font-black">{formatDistanceKm(calculateTotalKm(logs))}</p>
    </section>
  );
}
