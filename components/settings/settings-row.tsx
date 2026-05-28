import { ChevronRight } from "lucide-react";

export function SettingsRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-white/10 py-3 last:border-0">
      <div>
        <p className="font-bold">{label}</p>
        <p className="text-sm text-muted-copy">{value}</p>
      </div>
      <ChevronRight size={18} className="text-muted-copy" />
    </div>
  );
}
