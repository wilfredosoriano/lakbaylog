import Link from "next/link";
import { WifiOff } from "lucide-react";
import { SafeArea } from "@/components/app-shell/safe-area";

export default function OfflinePage() {
  return (
    <SafeArea>
      <section className="card flex min-h-[70dvh] flex-col items-center justify-center px-6 text-center">
        <div className="grid size-16 place-items-center rounded-3xl bg-brand/15 text-brand">
          <WifiOff size={30} />
        </div>
        <h1 className="mt-5 text-3xl font-black">You&apos;re Offline</h1>
        <p className="mt-3 text-sm leading-6 text-muted-copy">LakbayLog still works with local data. Return home to view cached trips and add new logs.</p>
        <Link href="/" className="button-primary mt-6 inline-flex items-center">View Offline Data</Link>
      </section>
    </SafeArea>
  );
}
