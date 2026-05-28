import type { Stop } from "@/lib/types/models";
import { StopCard } from "@/components/itinerary/stop-card";

export function Timeline({ stops }: { stops: Stop[] }) {
  return (
    <div className="relative space-y-4 before:absolute before:left-4 before:top-4 before:h-[calc(100%-2rem)] before:w-px before:bg-brand/35">
      {stops.map((stop) => (
        <StopCard key={stop.id} stop={stop} />
      ))}
    </div>
  );
}
