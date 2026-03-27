"use client";

import { create } from "zustand";
import { DesignDocument, Layer } from "@/types/editor";

type EditorState = {
  design: DesignDocument | null;
  selectedLayerId: string | null;
  history: DesignDocument[];
  future: DesignDocument[];
  setDesign: (design: DesignDocument) => void;
  selectLayer: (id: string | null) => void;
  updateLayer: (layerId: string, patch: Partial<Layer>) => void;
  addLayer: (layer: Layer) => void;
  deleteLayer: (layerId: string) => void;
  duplicateLayer: (layerId: string) => void;
  reorderLayer: (layerId: string, direction: "up" | "down") => void;
  undo: () => void;
  redo: () => void;
  rename: (name: string) => void;
};

function withHistory(design: DesignDocument | null, history: DesignDocument[]) {
  if (!design) return history;
  return [structuredClone(design), ...history].slice(0, 40);
}

export const useEditorStore = create<EditorState>((set, get) => ({
  design: null,
  selectedLayerId: null,
  history: [],
  future: [],
  setDesign: (design) => set({ design, history: [], future: [] }),
  selectLayer: (id) => set({ selectedLayerId: id }),
  rename: (name) =>
    set((state) => {
      if (!state.design) return state;
      return {
        history: withHistory(state.design, state.history),
        future: [],
        design: { ...state.design, name, updatedAt: new Date().toISOString() },
      };
    }),
  updateLayer: (layerId, patch) =>
    set((state) => {
      if (!state.design) return state;
      return {
        history: withHistory(state.design, state.history),
        future: [],
        design: {
          ...state.design,
          updatedAt: new Date().toISOString(),
          layers: state.design.layers.map((layer) =>
            layer.id === layerId ? ({ ...layer, ...patch } as Layer) : layer,
          ),
        },
      };
    }),
  addLayer: (layer) =>
    set((state) => {
      if (!state.design) return state;
      return {
        history: withHistory(state.design, state.history),
        future: [],
        selectedLayerId: layer.id,
        design: {
          ...state.design,
          updatedAt: new Date().toISOString(),
          layers: [...state.design.layers, layer],
        },
      };
    }),
  deleteLayer: (layerId) =>
    set((state) => {
      if (!state.design) return state;
      return {
        history: withHistory(state.design, state.history),
        future: [],
        selectedLayerId: null,
        design: {
          ...state.design,
          updatedAt: new Date().toISOString(),
          layers: state.design.layers.filter((layer) => layer.id !== layerId),
        },
      };
    }),
  duplicateLayer: (layerId) =>
    set((state) => {
      if (!state.design) return state;
      const target = state.design.layers.find((layer) => layer.id === layerId);
      if (!target) return state;
      const clone = { ...target, id: crypto.randomUUID(), x: target.x + 30, y: target.y + 30, name: `${target.name} Copy` };
      return {
        history: withHistory(state.design, state.history),
        future: [],
        selectedLayerId: clone.id,
        design: {
          ...state.design,
          updatedAt: new Date().toISOString(),
          layers: [...state.design.layers, clone],
        },
      };
    }),
  reorderLayer: (layerId, direction) =>
    set((state) => {
      if (!state.design) return state;
      const layers = [...state.design.layers];
      const idx = layers.findIndex((layer) => layer.id === layerId);
      if (idx < 0) return state;
      const newIndex = direction === "up" ? Math.min(layers.length - 1, idx + 1) : Math.max(0, idx - 1);
      const [item] = layers.splice(idx, 1);
      layers.splice(newIndex, 0, item);
      return {
        history: withHistory(state.design, state.history),
        future: [],
        design: { ...state.design, updatedAt: new Date().toISOString(), layers },
      };
    }),
  undo: () => {
    const { history, design, future } = get();
    if (!history.length || !design) return;
    const [previous, ...rest] = history;
    set({ design: previous, history: rest, future: [structuredClone(design), ...future] });
  },
  redo: () => {
    const { history, design, future } = get();
    if (!future.length || !design) return;
    const [next, ...rest] = future;
    set({ design: next, future: rest, history: [structuredClone(design), ...history] });
  },
}));
