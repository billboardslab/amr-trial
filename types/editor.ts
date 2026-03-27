export type CanvasPreset = {
  id: string;
  name: string;
  width: number;
  height: number;
};

export type LayerType = "text" | "image" | "shape" | "sticker";

export type LayerBase = {
  id: string;
  type: LayerType;
  x: number;
  y: number;
  width?: number;
  height?: number;
  rotation: number;
  opacity: number;
  locked?: boolean;
  visible?: boolean;
  name: string;
};

export type TextLayer = LayerBase & {
  type: "text";
  text: string;
  fontSize: number;
  fontFamily: string;
  fontWeight: number;
  fill: string;
  align: "left" | "center" | "right";
  letterSpacing: number;
  lineHeight: number;
  direction?: "ltr" | "rtl";
};

export type ImageLayer = LayerBase & {
  type: "image";
  src: string;
  cornerRadius?: number;
};

export type ShapeLayer = LayerBase & {
  type: "shape";
  fill: string;
  cornerRadius?: number;
};

export type StickerLayer = LayerBase & {
  type: "sticker";
  text: string;
  fill: string;
  textColor: string;
};

export type Layer = TextLayer | ImageLayer | ShapeLayer | StickerLayer;

export type DesignDocument = {
  id: string;
  name: string;
  presetId: string;
  width: number;
  height: number;
  updatedAt: string;
  layers: Layer[];
};

export type TemplateDefinition = {
  id: string;
  name: string;
  category: string;
  presetId: string;
  thumbnail: string;
  description: string;
  defaultLayers: Layer[];
};

export type ProductSeed = {
  id: string;
  name: string;
  category: string;
  subtitle: string;
  image: string;
  ingredients: string[];
  benefits: string[];
  languageVariant: "en" | "ar" | "both";
};

export type BrandConfig = {
  company: string;
  primaryColors: string[];
  secondaryColors: string[];
  fonts: {
    heading: string;
    body: string;
    arabic: string;
  };
  spacing: number[];
  exportPresets: { id: string; name: string; scale: number; quality: number }[];
};

export type StickerPreset = {
  id: string;
  label: string;
  fill: string;
  textColor: string;
};
