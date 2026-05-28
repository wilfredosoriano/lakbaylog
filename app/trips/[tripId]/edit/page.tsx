"use client";

import { useParams } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";
import { MobileHeader } from "@/components/app-shell/mobile-header";
import { SafeArea } from "@/components/app-shell/safe-area";
import { TripForm } from "@/components/trips/trip-form";
import { db } from "@/lib/db/dexie";

export default function EditTripPage() {
  const params = useParams<{ tripId: string }>();
  const trip = useLiveQuery(() => db.trips.get(params.tripId), [params.tripId]);

  return (
    <SafeArea>
      <MobileHeader title="Edit Trip" backHref={`/trips/${params.tripId}`} />
      {trip ? <TripForm trip={trip} /> : null}
    </SafeArea>
  );
}
