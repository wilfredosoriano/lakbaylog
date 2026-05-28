"use client";

import { useParams } from "next/navigation";
import { useLiveQuery } from "dexie-react-hooks";
import { CheckLogPanel } from "@/components/itinerary/check-log-panel";
import { MobileHeader } from "@/components/app-shell/mobile-header";
import { SafeArea } from "@/components/app-shell/safe-area";
import { db } from "@/lib/db/dexie";
import { toggleStopCompleted } from "@/lib/db/repositories/stops.repo";

export default function StopDetailsPage() {
  const params = useParams<{ stopId: string }>();
  const stop = useLiveQuery(() => db.stops.get(params.stopId), [params.stopId]);
  const logs = useLiveQuery(() => db.checkLogs.where("stopId").equals(params.stopId).reverse().sortBy("createdAt"), [params.stopId], []);

  if (!stop) return <SafeArea><MobileHeader title="Stop not found" backHref="/trips" /></SafeArea>;

  return (
    <SafeArea>
      <MobileHeader title={stop.title} subtitle={stop.locationName} backHref={`/trips/${stop.tripId}`} />
      <div className="space-y-4">
        <section className="h-44 rounded-[2rem] bg-[linear-gradient(135deg,rgba(32,198,183,.18),rgba(7,19,24,.3)),url('/hero.svg')] bg-cover bg-center" />
        <CheckLogPanel stop={stop} />
        <section className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-black">Stop Status</h2>
              <p className="text-sm text-muted-copy">{stop.completed ? "Completed" : "Pending"}</p>
            </div>
            <button className="button-primary" onClick={() => void toggleStopCompleted(stop.id)}>{stop.completed ? "Undo" : "Complete"}</button>
          </div>
        </section>
        <section className="card p-4">
          <h2 className="font-black">Notes</h2>
          <p className="mt-2 text-sm leading-6 text-muted-copy">{stop.notes || "No notes yet."}</p>
        </section>
        <section className="space-y-2">
          <h2 className="font-black">Recent Logs</h2>
          {logs.map((log) => (
            <div key={log.id} className="card p-3 text-sm">
              <span className="font-bold">{log.type}</span> <span className="text-muted-copy">{new Date(log.timestamp).toLocaleString()}</span>
            </div>
          ))}
        </section>
      </div>
    </SafeArea>
  );
}
