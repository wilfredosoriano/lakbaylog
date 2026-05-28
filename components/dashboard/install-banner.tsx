"use client";

import { Download, X } from "lucide-react";
import { useState } from "react";
import { useInstallPrompt } from "@/lib/hooks/use-install-prompt";

export function InstallBanner() {
  const [dismissed, setDismissed] = useState(false);
  const { canInstall, install } = useInstallPrompt();

  if (dismissed) return null;

  return (
    <section className="card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="grid size-12 place-items-center rounded-2xl bg-brand/20 text-brand">
          <Download size={24} />
        </div>
        <button className="text-muted-copy" onClick={() => setDismissed(true)} aria-label="Dismiss install banner">
          <X size={18} />
        </button>
      </div>
      <h2 className="mt-4 text-lg font-black">Install LakbayLog</h2>
      <p className="mt-2 text-sm leading-6 text-muted-copy">Add to Home Screen for a faster standalone road trip tracker that keeps working offline.</p>
      <button className="button-primary mt-4 w-full" onClick={() => void install()}>
        {canInstall ? "Install Now" : "Use Safari Share, then Add to Home Screen"}
      </button>
    </section>
  );
}
