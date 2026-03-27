import { TemplateDefinition } from "@/types/editor";

export const canvasPresets = [
  { id: "ig-post", name: "Instagram Post", width: 1080, height: 1080 },
  { id: "ig-story", name: "Instagram Story", width: 1080, height: 1920 },
  { id: "facebook-post", name: "Facebook Post", width: 1200, height: 630 },
  { id: "promo-banner", name: "Promotional Banner", width: 1600, height: 700 },
  { id: "hero-poster", name: "Product Hero Poster", width: 1200, height: 1500 },
];

const baseText = {
  type: "text" as const,
  x: 90,
  y: 120,
  rotation: 0,
  opacity: 1,
  fontSize: 74,
  fontFamily: "Inter",
  fontWeight: 700,
  fill: "#123524",
  align: "left" as const,
  letterSpacing: 0,
  lineHeight: 1.2,
};

export const templateSeed: TemplateDefinition[] = [
  {
    id: "template-instagram-hero",
    name: "Instagram Product Hero",
    category: "Social",
    presetId: "ig-post",
    thumbnail: "/assets/backgrounds/template-1.svg",
    description: "Clean product hero layout with bilingual text support.",
    defaultLayers: [
      { id: "bg", type: "shape", name: "Background", x: 0, y: 0, width: 1080, height: 1080, fill: "#F7F1E8", rotation: 0, opacity: 1 },
      { ...baseText, id: "h1", name: "Heading", text: "Refresh Your Ritual" },
      { ...baseText, id: "h1ar", name: "Arabic Heading", y: 230, fontFamily: "Tahoma", direction: "rtl", text: "انتعاش طبيعي كل يوم" },
      { id: "prod", type: "image", name: "Product", src: "/assets/products/green-tea.svg", x: 560, y: 240, width: 420, height: 620, rotation: -6, opacity: 1 }
    ]
  },
  {
    id: "template-story-offer",
    name: "Instagram Story Offer",
    category: "Social",
    presetId: "ig-story",
    thumbnail: "/assets/backgrounds/template-2.svg",
    description: "High-conversion full-height story promo.",
    defaultLayers: [
      { id: "bg", type: "shape", name: "Background", x: 0, y: 0, width: 1080, height: 1920, fill: "#E9F4EE", rotation: 0, opacity: 1 },
      { ...baseText, id: "h", name: "Heading", y: 180, text: "Weekend Herbal Offer", fontSize: 86 },
      { id: "s", type: "sticker", name: "Sticker", text: "20% FREE", x: 90, y: 460, width: 280, height: 96, fill: "#C62828", textColor: "#FFFFFF", rotation: 0, opacity: 1 },
      { id: "prod", type: "image", name: "Product", src: "/assets/products/chamomile.svg", x: 420, y: 660, width: 560, height: 860, rotation: 0, opacity: 1 }
    ]
  },
  {
    id: "template-ingredient-card",
    name: "Ingredient Highlight Card",
    category: "Education",
    presetId: "facebook-post",
    thumbnail: "/assets/backgrounds/template-3.svg",
    description: "Ingredient focus card with benefits bullets.",
    defaultLayers: [
      { id: "bg", type: "shape", name: "Background", x: 0, y: 0, width: 1200, height: 630, fill: "#FFF8E8", rotation: 0, opacity: 1 },
      { ...baseText, id: "h", name: "Heading", y: 64, text: "Ginger Root Benefits", fontSize: 64 },
      { ...baseText, id: "b", name: "Body", y: 190, text: "• Digestive comfort\n• Warming immunity support", fontSize: 40, fontWeight: 500 },
      { id: "i", type: "image", name: "Ingredient", src: "/assets/products/ginger.svg", x: 850, y: 80, width: 300, height: 460, rotation: 0, opacity: 1 }
    ]
  },
  {
    id: "template-before-after",
    name: "Before/After Promo",
    category: "Promotional",
    presetId: "promo-banner",
    thumbnail: "/assets/backgrounds/template-4.svg",
    description: "Split banner for transformation campaigns.",
    defaultLayers: [
      { id: "left", type: "shape", name: "Left Side", x: 0, y: 0, width: 800, height: 700, fill: "#F7F1E8", rotation: 0, opacity: 1 },
      { id: "right", type: "shape", name: "Right Side", x: 800, y: 0, width: 800, height: 700, fill: "#E9F4EE", rotation: 0, opacity: 1 },
      { ...baseText, id: "t1", name: "Before", y: 120, text: "Before", fontSize: 72 },
      { ...baseText, id: "t2", name: "After", x: 890, y: 120, text: "After", fontSize: 72 },
      { id: "prod", type: "image", name: "Product", src: "/assets/products/detox.svg", x: 650, y: 170, width: 300, height: 460, rotation: 0, opacity: 1 }
    ]
  },
  {
    id: "template-offer-card",
    name: "Offer / Discount Creative",
    category: "Sales",
    presetId: "ig-post",
    thumbnail: "/assets/backgrounds/template-5.svg",
    description: "Promotional offer card with CTA focus.",
    defaultLayers: [
      { id: "bg", type: "shape", name: "Background", x: 0, y: 0, width: 1080, height: 1080, fill: "#123524", rotation: 0, opacity: 1 },
      { ...baseText, id: "h", name: "Heading", y: 120, fill: "#FFFFFF", text: "Limited Offer", fontSize: 88 },
      { id: "badge", type: "sticker", name: "Badge", text: "Best Seller", x: 90, y: 280, width: 300, height: 96, fill: "#D88A2D", textColor: "#FFFFFF", rotation: 0, opacity: 1 },
      { id: "prod", type: "image", name: "Product", src: "/assets/products/hibiscus.svg", x: 560, y: 260, width: 420, height: 640, rotation: -8, opacity: 1 }
    ]
  }
];
