import { cn } from "@/lib/utils/cn";

export function StatusPill({ children, tone = "green" }: { children: React.ReactNode; tone?: "green" | "blue" | "yellow" | "gray" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold",
        tone === "green" && "bg-brand/15 text-brand",
        tone === "blue" && "bg-sky-400/15 text-sky-300",
        tone === "yellow" && "bg-yellow-400/15 text-yellow-300",
        tone === "gray" && "bg-white/10 text-muted-copy",
      )}
    >
      {children}
    </span>
  );
}
