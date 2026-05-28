"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createStop, updateStop } from "@/lib/db/repositories/stops.repo";
import type { Stop, StopType } from "@/lib/types/models";

export function StopForm({ tripId, stop, nextSortOrder = 1 }: { tripId: string; stop?: Stop; nextSortOrder?: number }) {
  const router = useRouter();
  const [title, setTitle] = useState(stop?.title ?? "");
  const [locationName, setLocationName] = useState(stop?.locationName ?? "");
  const [date, setDate] = useState(stop?.date ?? new Date().toISOString().slice(0, 10));
  const [type, setType] = useState<StopType>(stop?.type ?? "destination");
  const [notes, setNotes] = useState(stop?.notes ?? "");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = { tripId, title, locationName, date, type, notes, sortOrder: stop?.sortOrder ?? nextSortOrder };
    const saved = stop ? await updateStop(stop.id, payload) : await createStop(payload);
    router.push(`/stops/${saved.id}`);
  }

  return (
    <form className="space-y-3" onSubmit={onSubmit}>
      <input className="field" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Stop title" required />
      <input className="field" value={locationName} onChange={(event) => setLocationName(event.target.value)} placeholder="Location" required />
      <div className="grid grid-cols-2 gap-3">
        <input className="field" type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
        <select className="field" value={type} onChange={(event) => setType(event.target.value as StopType)}>
          <option value="destination">Destination</option>
          <option value="stopover">Stopover</option>
          <option value="gas">Gas</option>
          <option value="food">Food</option>
          <option value="lodging">Lodging</option>
        </select>
      </div>
      <textarea className="field min-h-24 resize-none" value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Notes" />
      <button className="button-primary w-full" type="submit">{stop ? "Save Stop" : "Add Stop"}</button>
    </form>
  );
}
