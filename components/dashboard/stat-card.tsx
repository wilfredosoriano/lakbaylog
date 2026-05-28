export function StatCard({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="card p-4">
      <p className="text-xs font-semibold text-muted-copy">{label}</p>
      <p className="mt-2 text-2xl font-black">{value}</p>
      {accent ? <p className="mt-1 text-xs font-bold text-brand">{accent}</p> : null}
    </div>
  );
}
