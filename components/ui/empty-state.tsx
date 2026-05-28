import type { ReactNode } from "react";

export function EmptyState({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <div className="card flex min-h-72 flex-col items-center justify-center gap-4 px-6 py-10 text-center">
      <div className="grid size-16 place-items-center rounded-3xl bg-card-soft text-3xl">⌁</div>
      <div>
        <h2 className="text-xl font-extrabold">{title}</h2>
        <p className="mt-2 text-sm leading-6 text-muted-copy">{body}</p>
      </div>
      {action}
    </div>
  );
}
