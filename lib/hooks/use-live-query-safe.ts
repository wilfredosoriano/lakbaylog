"use client";

import { useLiveQuery } from "dexie-react-hooks";

export function useLiveQuerySafe<T>(query: () => Promise<T> | T, deps: unknown[], fallback: T) {
  return useLiveQuery(query, deps, fallback) ?? fallback;
}
