import { Cloud, Database, Smartphone, ShieldCheck } from "lucide-react";
import { MobileHeader } from "@/components/app-shell/mobile-header";
import { SafeArea } from "@/components/app-shell/safe-area";

const cards = [
  { icon: Cloud, title: "Sync Status", body: "All changes are saved locally first." },
  { icon: Database, title: "Cached for Offline", body: "Trips, stops, expenses, and logs live in IndexedDB." },
  { icon: Smartphone, title: "PWA Ready", body: "Install from Safari using Add to Home Screen." },
  { icon: ShieldCheck, title: "Safe & Private", body: "Your MVP data stays on this device." },
];

export default function PwaPage() {
  return (
    <SafeArea>
      <MobileHeader title="Offline/PWA Status" backHref="/settings" />
      <div className="space-y-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <section key={card.title} className="card flex items-center gap-4 p-4">
              <div className="grid size-12 place-items-center rounded-2xl bg-brand/15 text-brand"><Icon size={24} /></div>
              <div>
                <h2 className="font-black">{card.title}</h2>
                <p className="text-sm text-muted-copy">{card.body}</p>
              </div>
            </section>
          );
        })}
      </div>
    </SafeArea>
  );
}
