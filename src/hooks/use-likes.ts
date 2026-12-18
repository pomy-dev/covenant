import { useSyncExternalStore } from "react";

// Demo-only likes stored in the browser so the feature feels real without a backend.
const KEY = "covenant-likes";
const listeners = new Set<() => void>();

function read(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

let snapshot = read();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function toggle(id: string) {
  snapshot = snapshot.includes(id) ? snapshot.filter((x) => x !== id) : [...snapshot, id];
  localStorage.setItem(KEY, JSON.stringify(snapshot));
  listeners.forEach((l) => l());
}

export function useLikes() {
  const liked = useSyncExternalStore(subscribe, () => snapshot);
  return { liked, isLiked: (id: string) => liked.includes(id), toggle };
}
