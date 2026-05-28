export function formatDistanceKm(value?: number) {
  return `${Math.round(value ?? 0).toLocaleString()} km`;
}
