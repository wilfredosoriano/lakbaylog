"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { MobileHeader } from "@/components/app-shell/mobile-header";
import { SafeArea } from "@/components/app-shell/safe-area";
import { SettingsRow } from "@/components/settings/settings-row";
import { SyncStatusCard } from "@/components/settings/sync-status-card";
import { db } from "@/lib/db/dexie";

export default function SettingsPage() {
  const settings = useLiveQuery(() => db.settings.get("local"), [], undefined);

  return (
    <SafeArea>
      <MobileHeader title="Settings" />
      <div className="space-y-4">
        <section className="card p-4">
          <h2 className="font-black">Juan Dela Cruz</h2>
          <p className="text-sm text-muted-copy">Local profile · no login required</p>
        </section>
        <section className="card p-4">
          <SettingsRow label="Preferred Vehicle" value={settings?.preferredVehicle ?? "Toyota Fortuner"} />
          <SettingsRow label="Currency" value={settings?.currency ?? "PHP"} />
          <SettingsRow label="Theme" value="Dark" />
          <SettingsRow label="Units" value="Kilometers" />
        </section>
        <section className="card p-4">
          <SettingsRow label="Backup & Sync" value="Prepared for future Supabase sync" />
          <SettingsRow label="Export Trip History" value="Planned for a future release" />
        </section>
        <SyncStatusCard />
      </div>
    </SafeArea>
  );
}
