"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Trip } from "@/lib/types/models";
import { createTrip, updateTrip } from "@/lib/db/repositories/trips.repo";

export function TripForm({ trip }: { trip?: Trip }) {
  const router = useRouter();
  const [title, setTitle] = useState(trip?.title ?? "");
  const [startDate, setStartDate] = useState(trip?.startDate ?? new Date().toISOString().slice(0, 10));
  const [endDate, setEndDate] = useState(trip?.endDate ?? "");
  const [origin, setOrigin] = useState(trip?.origin ?? "");
  const [destination, setDestination] = useState(trip?.destination ?? "");
  const [estimatedDistanceKm, setEstimatedDistanceKm] = useState(String(trip?.estimatedDistanceKm ?? ""));
  const [description, setDescription] = useState(trip?.description ?? "");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = {
      title,
      startDate,
      endDate: endDate || undefined,
      status: trip?.status ?? "planned",
      currency: trip?.currency ?? "PHP",
      origin,
      destination,
      estimatedDistanceKm: Number(estimatedDistanceKm) || undefined,
      description,
    } as const;

    const saved = trip ? await updateTrip(trip.id, payload) : await createTrip(payload);
    router.push(`/trips/${saved.id}`);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input className="field" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Trip title" required />
      <div className="grid grid-cols-2 gap-3">
        <input className="field" type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} required />
        <input className="field" type="date" value={endDate} onChange={(event) => setEndDate(event.target.value)} />
      </div>
      <input className="field" value={origin} onChange={(event) => setOrigin(event.target.value)} placeholder="Origin" />
      <input className="field" value={destination} onChange={(event) => setDestination(event.target.value)} placeholder="Destination" />
      <input className="field" inputMode="decimal" value={estimatedDistanceKm} onChange={(event) => setEstimatedDistanceKm(event.target.value)} placeholder="Estimated distance in km" />
      <textarea className="field min-h-28 resize-none" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Notes or plan" />
      <button className="button-primary w-full" type="submit">{trip ? "Save Trip" : "Create Trip"}</button>
    </form>
  );
}
