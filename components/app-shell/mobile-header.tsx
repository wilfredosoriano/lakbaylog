import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export function MobileHeader({ title, subtitle, backHref }: { title: string; subtitle?: string; backHref?: string }) {
  return (
    <header className="mb-5 flex items-center gap-3">
      {backHref ? (
        <Link href={backHref} className="grid size-10 place-items-center rounded-full bg-white/8">
          <ChevronLeft size={22} />
        </Link>
      ) : null}
      <div>
        <h1 className="text-2xl font-black tracking-normal">{title}</h1>
        {subtitle ? <p className="text-sm text-muted-copy">{subtitle}</p> : null}
      </div>
    </header>
  );
}
