import { DesignDocument } from "@/types/editor";

const STORAGE_KEY = "al-attar-designs-v1";

export function getDesigns(): DesignDocument[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as DesignDocument[];
  } catch {
    return [];
  }
}

export function saveDesigns(designs: DesignDocument[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(designs));
}

export function upsertDesign(design: DesignDocument) {
  const all = getDesigns();
  const index = all.findIndex((d) => d.id === design.id);
  if (index >= 0) {
    all[index] = design;
  } else {
    all.unshift(design);
  }
  saveDesigns(all);
}
