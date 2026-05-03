const STORAGE_KEY = 'cars-ui-state';

export type SortDir = 'asc' | 'desc';

export interface PersistedState {
  search?: string;
  sortField?: string;
  sortDir?: SortDir;
}

export function loadState(): PersistedState {
  if (typeof localStorage === 'undefined') return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

export function saveState(state: PersistedState): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
