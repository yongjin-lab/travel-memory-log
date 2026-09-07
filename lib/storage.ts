import { SAMPLE_STATE, STORAGE_KEY } from "./mock-data";
import type { PersistedState } from "./types";

function isState(value: unknown): value is PersistedState {
  if (!value || typeof value !== "object") return false;
  const v = value as PersistedState;
  return Boolean(v.trip && Array.isArray(v.entries));
}

export function loadState(): PersistedState {
  if (typeof window === "undefined") return SAMPLE_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_STATE));
      return SAMPLE_STATE;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!isState(parsed)) return SAMPLE_STATE;
    return parsed;
  } catch {
    return SAMPLE_STATE;
  }
}

export function saveState(state: PersistedState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetState(): PersistedState {
  saveState(SAMPLE_STATE);
  return SAMPLE_STATE;
}
