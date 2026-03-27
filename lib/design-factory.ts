import { templateSeed, canvasPresets } from "@/data/templates";
import { DesignDocument } from "@/types/editor";

export function createDesignFromTemplate(templateId: string): DesignDocument {
  const template = templateSeed.find((item) => item.id === templateId) ?? templateSeed[0];
  const preset = canvasPresets.find((item) => item.id === template.presetId) ?? canvasPresets[0];

  return {
    id: crypto.randomUUID(),
    name: `${template.name} Draft`,
    presetId: preset.id,
    width: preset.width,
    height: preset.height,
    updatedAt: new Date().toISOString(),
    layers: structuredClone(template.defaultLayers),
  };
}

export function createBlankDesign(presetId: string): DesignDocument {
  const preset = canvasPresets.find((item) => item.id === presetId) ?? canvasPresets[0];
  return {
    id: crypto.randomUUID(),
    name: `New ${preset.name}`,
    presetId: preset.id,
    width: preset.width,
    height: preset.height,
    updatedAt: new Date().toISOString(),
    layers: [
      {
        id: crypto.randomUUID(),
        type: "shape",
        name: "Background",
        x: 0,
        y: 0,
        width: preset.width,
        height: preset.height,
        fill: "#F7F1E8",
        rotation: 0,
        opacity: 1,
      },
    ],
  };
}
