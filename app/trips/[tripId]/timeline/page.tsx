"use client";

import { useParams } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";
import { MobileHeader } from "@/components/app-shell/mobile-header";
import { SafeArea } from "@/components/app-shell/safe-area";
import { Timeline } from "@/components/itinerary/timeline";
import { db } from "@/lib/db/dexie";

export default function TimelinePage() {
  const params = useParams<{ tripId: string }>();
  const trip = useLiveQuery(() => db.trips.get(params.tripId), [params.tripId]);
  const stops = useLiveQuery(() => db.stops.where("tripId").equals(params.tripId).sortBy("sortOrder"), [params.tripId], []).filter((stop) => !stop.deletedAt);

  return (
    <SafeArea>
      <MobileHeader title="Itinerary" subtitle={trip?.title} backHref={`/trips/${params.tripId}`} />
      <Timeline stops={stops} />
    </SafeArea>
  );
}
