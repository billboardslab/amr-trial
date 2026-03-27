"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { Layer as KonvaLayer, Rect, Stage, Text, Transformer } from "react-konva";
import { Download, Redo2, Save, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { canvasPresets, templateSeed } from "@/data/templates";
import brand from "@/data/brand-config.json";
import products from "@/data/products.json";
import stickers from "@/data/stickers.json";
import { getDesigns, upsertDesign } from "@/lib/storage";
import { createBlankDesign, createDesignFromTemplate } from "@/lib/design-factory";
import { Layer } from "@/types/editor";
import { useEditorStore } from "@/features/editor/store/use-editor-store";
import { KonvaImageNode } from "./konva-image";

const toJpegData = (stage: any, scale: number) => stage.toDataURL({ pixelRatio: scale, mimeType: "image/jpeg", quality: 0.95 });

function downloadDataUrl(dataUrl: string, fileName: string) {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = fileName;
  link.click();
}

export function EditorWorkspace({ designId }: { designId: string }) {
  const stageRef = useRef<any>(null);
  const trRef = useRef<any>(null);
  const {
    design,
    setDesign,
    selectedLayerId,
    selectLayer,
    updateLayer,
    addLayer,
    deleteLayer,
    duplicateLayer,
    reorderLayer,
    undo,
    redo,
    rename,
  } = useEditorStore();

  const [leftTab, setLeftTab] = useState<"templates" | "assets" | "products" | "layers">("templates");
  const [scale, setScale] = useState(0.46);

  useEffect(() => {
    const all = getDesigns();
    const current = all.find((item) => item.id === designId) ?? all[0] ?? createBlankDesign(canvasPresets[0].id);
    if (!all.find((item) => item.id === current.id)) upsertDesign(current);
    setDesign(current);
  }, [designId, setDesign]);

  useEffect(() => {
    if (!design) return;
    const timer = setTimeout(() => upsertDesign(design), 500);
    return () => clearTimeout(timer);
  }, [design]);

  const selectedLayer = useMemo(
    () => design?.layers.find((layer) => layer.id === selectedLayerId) ?? null,
    [design?.layers, selectedLayerId],
  );

  useEffect(() => {
    if (!trRef.current || !stageRef.current) return;
    const transformer = trRef.current;
    if (!selectedLayerId) {
      transformer.nodes([]);
      return;
    }
    const node = stageRef.current.findOne(`#${selectedLayerId}`);
    if (node) transformer.nodes([node]);
  }, [selectedLayerId, design?.layers]);

  if (!design) return <div className="p-8">Loading editor...</div>;

  const addText = (direction: "ltr" | "rtl") => {
    addLayer({
      id: crypto.randomUUID(),
      type: "text",
      name: direction === "rtl" ? "Arabic Text" : "English Text",
      text: direction === "rtl" ? "نص عربي" : "English Text",
      x: 100,
      y: 100,
      rotation: 0,
      opacity: 1,
      fontSize: 62,
      fontFamily: direction === "rtl" ? brand.fonts.arabic : brand.fonts.heading,
      fontWeight: 700,
      fill: "#123524",
      align: direction === "rtl" ? "right" : "left",
      letterSpacing: 0,
      lineHeight: 1.2,
      direction,
    });
  };

  const insertProduct = (src: string, name: string) => {
    addLayer({
      id: crypto.randomUUID(),
      type: "image",
      name,
      src,
      x: 260,
      y: 260,
      width: 340,
      height: 520,
      rotation: 0,
      opacity: 1,
    });
  };

  const addSticker = (label: string, fill: string, textColor: string) => {
    addLayer({
      id: crypto.randomUUID(),
      type: "sticker",
      name: label,
      text: label,
      x: 100,
      y: 100,
      width: 240,
      height: 82,
      rotation: 0,
      opacity: 1,
      fill,
      textColor,
    });
  };

  const addShape = () => {
    addLayer({
      id: crypto.randomUUID(),
      type: "shape",
      name: "Shape",
      x: 150,
      y: 150,
      width: 280,
      height: 180,
      rotation: 0,
      opacity: 0.9,
      fill: brand.secondaryColors[2],
      cornerRadius: 18,
    });
  };

  const onUploadImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      insertProduct(reader.result as string, file.name);
    };
    reader.readAsDataURL(file);
  };

  const loadTemplate = (templateId: string) => {
    const doc = createDesignFromTemplate(templateId);
    const merged = { ...doc, id: design.id, name: doc.name, updatedAt: new Date().toISOString() };
    setDesign(merged);
    selectLayer(null);
  };

  const saveNow = () => {
    upsertDesign({ ...design, updatedAt: new Date().toISOString() });
  };

  const exportImage = (format: "png" | "jpg", presetId: string) => {
    const preset = brand.exportPresets.find((item) => item.id === presetId) ?? brand.exportPresets[0];
    const stage = stageRef.current;
    if (!stage) return;
    const data = format === "png" ? stage.toDataURL({ pixelRatio: preset.scale }) : toJpegData(stage, preset.scale);
    downloadDataUrl(data, `${design.name.replaceAll(" ", "-").toLowerCase()}-${preset.id}.${format}`);
  };

  return (
    <div className="grid h-screen grid-cols-[280px_1fr_320px] bg-[#f5f6f8]">
      <aside className="border-r bg-white p-4">
        <div className="mb-4 flex gap-2 text-xs">
          {(["templates", "assets", "products", "layers"] as const).map((tab) => (
            <button
              key={tab}
              className={`rounded px-2 py-1 capitalize ${leftTab === tab ? "bg-primary text-white" : "bg-muted"}`}
              onClick={() => setLeftTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {leftTab === "templates" && (
          <div className="space-y-2">
            {templateSeed.map((template) => (
              <button
                key={template.id}
                onClick={() => loadTemplate(template.id)}
                className="w-full rounded-lg border p-2 text-left text-sm hover:bg-muted"
              >
                <p className="font-medium">{template.name}</p>
                <p className="text-xs text-muted-foreground">{template.category}</p>
              </button>
            ))}
          </div>
        )}

        {leftTab === "assets" && (
          <div className="space-y-4 text-sm">
            <div>
              <p className="mb-1 font-medium">Logos & Upload</p>
              <Button size="sm" variant="outline" onClick={() => insertProduct("/assets/logos/al-attar-logo.svg", "Brand Logo")}>Insert Logo</Button>
              <Label className="mt-2 block">Upload Background / Image</Label>
              <input type="file" accept="image/*" onChange={onUploadImage} className="mt-1 w-full text-xs" />
            </div>
            <div>
              <p className="mb-1 font-medium">Palette</p>
              <div className="flex flex-wrap gap-2">{[...brand.primaryColors, ...brand.secondaryColors].map((color) => <button key={color} className="h-7 w-7 rounded border" style={{ backgroundColor: color }} onClick={() => selectedLayer && updateLayer(selectedLayer.id, { fill: color } as Partial<Layer>)} />)}</div>
            </div>
            <div>
              <p className="mb-1 font-medium">Stickers</p>
              <div className="flex flex-wrap gap-2">
                {stickers.map((sticker) => (
                  <button key={sticker.id} className="rounded bg-muted px-2 py-1 text-xs" onClick={() => addSticker(sticker.label, sticker.fill, sticker.textColor)}>{sticker.label}</button>
                ))}
              </div>
            </div>
            <Button size="sm" onClick={addShape}>Add Shape</Button>
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => addText("ltr")}>Add EN Text</Button>
              <Button size="sm" variant="secondary" onClick={() => addText("rtl")}>Add AR Text</Button>
            </div>
          </div>
        )}

        {leftTab === "products" && (
          <div className="space-y-2">
            {products.map((product) => (
              <button key={product.id} onClick={() => insertProduct(product.image, product.name)} className="w-full rounded-lg border p-2 text-left hover:bg-muted">
                <p className="text-xs text-muted-foreground">{product.category}</p>
                <p className="text-sm font-medium">{product.name}</p>
                <p className="text-xs text-muted-foreground">{product.subtitle}</p>
              </button>
            ))}
          </div>
        )}

        {leftTab === "layers" && (
          <div className="space-y-2">
            {[...design.layers].reverse().map((layer) => (
              <button key={layer.id} className={`flex w-full items-center justify-between rounded border p-2 text-left text-sm ${selectedLayerId === layer.id ? "border-primary" : ""}`} onClick={() => selectLayer(layer.id)}>
                <span>{layer.name}</span>
                {layer.locked ? <span>🔒</span> : null}
              </button>
            ))}
          </div>
        )}
      </aside>

      <main className="flex flex-col overflow-hidden">
        <div className="flex items-center gap-2 border-b bg-white p-3">
          <Input value={design.name} onChange={(e) => rename(e.target.value)} className="max-w-xs" />
          <Button size="sm" variant="outline" onClick={undo}><Undo2 className="h-4 w-4" />Undo</Button>
          <Button size="sm" variant="outline" onClick={redo}><Redo2 className="h-4 w-4" />Redo</Button>
          <Button size="sm" variant="outline" onClick={saveNow}><Save className="h-4 w-4" />Save</Button>
          <Button size="sm" onClick={() => exportImage("png", "social")}><Download className="h-4 w-4" />Export PNG</Button>
          <Button size="sm" variant="secondary" onClick={() => exportImage("jpg", "web")}>Export JPG</Button>
          <div className="ml-auto flex items-center gap-2 text-xs">
            Zoom
            <input type="range" min="0.2" max="1" step="0.02" value={scale} onChange={(e) => setScale(Number(e.target.value))} />
          </div>
        </div>

        <div className="flex-1 overflow-auto p-10">
          <div className="mx-auto w-fit rounded-xl border bg-white p-4 shadow-sm">
            <Stage
              ref={stageRef}
              width={design.width * scale}
              height={design.height * scale}
              onMouseDown={(e) => {
                if (e.target === e.target.getStage()) selectLayer(null);
              }}
            >
              <KonvaLayer scaleX={scale} scaleY={scale}>
                {design.layers.map((layer) => {
                  const commonProps = {
                    id: layer.id,
                    key: layer.id,
                    x: layer.x,
                    y: layer.y,
                    rotation: layer.rotation,
                    opacity: layer.opacity,
                    draggable: !layer.locked,
                    onClick: () => selectLayer(layer.id),
                    onTap: () => selectLayer(layer.id),
                    onDragEnd: (evt: any) => updateLayer(layer.id, { x: evt.target.x(), y: evt.target.y() }),
                  };

                  if (layer.type === "shape") {
                    return (
                      <Rect
                        {...commonProps}
                        width={layer.width ?? 240}
                        height={layer.height ?? 120}
                        fill={layer.fill}
                        cornerRadius={layer.cornerRadius ?? 0}
                        onTransformEnd={(evt) => {
                          const node = evt.target;
                          const sx = node.scaleX();
                          const sy = node.scaleY();
                          node.scaleX(1);
                          node.scaleY(1);
                          updateLayer(layer.id, {
                            x: node.x(), y: node.y(), width: Math.max(20, node.width() * sx), height: Math.max(20, node.height() * sy), rotation: node.rotation(),
                          });
                        }}
                      />
                    );
                  }

                  if (layer.type === "text") {
                    return (
                      <Text
                        {...commonProps}
                        text={layer.text}
                        fontSize={layer.fontSize}
                        fontFamily={layer.fontFamily}
                        fontStyle={layer.fontWeight >= 700 ? "bold" : "normal"}
                        fill={layer.fill}
                        align={layer.align}
                        letterSpacing={layer.letterSpacing}
                        lineHeight={layer.lineHeight}
                        direction={layer.direction}
                        width={layer.width ?? 500}
                        onTransformEnd={(evt) => {
                          const node = evt.target;
                          const sx = node.scaleX();
                          node.scaleX(1);
                          node.scaleY(1);
                          updateLayer(layer.id, {
                            x: node.x(), y: node.y(), width: Math.max(80, node.width() * sx), fontSize: Math.max(12, layer.fontSize * sx), rotation: node.rotation(),
                          });
                        }}
                      />
                    );
                  }

                  if (layer.type === "sticker") {
                    return (
                      <Fragment key={layer.id}>
                        <Rect
                          {...commonProps}
                          width={layer.width ?? 220}
                          height={layer.height ?? 76}
                          fill={layer.fill}
                          cornerRadius={16}
                          onTransformEnd={(evt) => {
                            const node = evt.target;
                            const sx = node.scaleX();
                            const sy = node.scaleY();
                            node.scaleX(1); node.scaleY(1);
                            updateLayer(layer.id, { x: node.x(), y: node.y(), width: Math.max(80, node.width() * sx), height: Math.max(40, node.height() * sy), rotation: node.rotation() });
                          }}
                        />
                        <Text text={layer.text} x={layer.x + 16} y={layer.y + 20} fill={layer.textColor} fontSize={28} fontStyle="bold" listening={false} />
                      </Fragment>
                    );
                  }

                  return (
                    <KonvaImageNode
                      key={layer.id}
                      src={layer.src}
                      x={layer.x}
                      y={layer.y}
                      width={layer.width ?? 300}
                      height={layer.height ?? 450}
                      opacity={layer.opacity}
                      rotation={layer.rotation}
                      draggable={!layer.locked}
                      onClick={() => selectLayer(layer.id)}
                      onDragEnd={(x, y) => updateLayer(layer.id, { x, y })}
                      onTransformEnd={(payload) => updateLayer(layer.id, payload)}
                    />
                  );
                })}
                <Transformer ref={trRef} rotateEnabled enabledAnchors={["top-left", "top-right", "bottom-left", "bottom-right"]} />
              </KonvaLayer>
            </Stage>
          </div>
        </div>
      </main>

      <aside className="border-l bg-white p-4 text-sm">
        <h3 className="mb-3 font-semibold">Properties</h3>
        {!selectedLayer ? (
          <p className="text-muted-foreground">Select a layer to edit details.</p>
        ) : (
          <div className="space-y-3">
            <Label>Layer Name</Label>
            <Input value={selectedLayer.name} onChange={(e) => updateLayer(selectedLayer.id, { name: e.target.value })} />
            <div className="grid grid-cols-2 gap-2">
              <div><Label>X</Label><Input type="number" value={Math.round(selectedLayer.x)} onChange={(e) => updateLayer(selectedLayer.id, { x: Number(e.target.value) })} /></div>
              <div><Label>Y</Label><Input type="number" value={Math.round(selectedLayer.y)} onChange={(e) => updateLayer(selectedLayer.id, { y: Number(e.target.value) })} /></div>
              <div><Label>Opacity</Label><Input type="number" min={0} max={1} step={0.05} value={selectedLayer.opacity} onChange={(e) => updateLayer(selectedLayer.id, { opacity: Number(e.target.value) })} /></div>
              <div><Label>Rotation</Label><Input type="number" value={Math.round(selectedLayer.rotation)} onChange={(e) => updateLayer(selectedLayer.id, { rotation: Number(e.target.value) })} /></div>
            </div>

            {selectedLayer.type === "text" && (
              <>
                <Label>Text Content</Label>
                <Input value={selectedLayer.text} onChange={(e) => updateLayer(selectedLayer.id, { text: e.target.value })} />
                <div className="grid grid-cols-2 gap-2">
                  <div><Label>Font Size</Label><Input type="number" value={selectedLayer.fontSize} onChange={(e) => updateLayer(selectedLayer.id, { fontSize: Number(e.target.value) })} /></div>
                  <div><Label>Weight</Label><Input type="number" value={selectedLayer.fontWeight} onChange={(e) => updateLayer(selectedLayer.id, { fontWeight: Number(e.target.value) })} /></div>
                  <div><Label>Line Height</Label><Input type="number" step={0.1} value={selectedLayer.lineHeight} onChange={(e) => updateLayer(selectedLayer.id, { lineHeight: Number(e.target.value) })} /></div>
                  <div><Label>Letter Spacing</Label><Input type="number" step={0.2} value={selectedLayer.letterSpacing} onChange={(e) => updateLayer(selectedLayer.id, { letterSpacing: Number(e.target.value) })} /></div>
                </div>
                <Label>Text Color</Label>
                <input type="color" value={selectedLayer.fill} onChange={(e) => updateLayer(selectedLayer.id, { fill: e.target.value })} className="h-10 w-full" />
              </>
            )}

            {(selectedLayer.type === "shape" || selectedLayer.type === "sticker") && (
              <>
                <Label>Fill Color</Label>
                <input type="color" value={selectedLayer.fill} onChange={(e) => updateLayer(selectedLayer.id, { fill: e.target.value })} className="h-10 w-full" />
              </>
            )}

            <div className="grid grid-cols-2 gap-2">
              <Button size="sm" variant="outline" onClick={() => duplicateLayer(selectedLayer.id)}>Duplicate</Button>
              <Button size="sm" variant="outline" onClick={() => updateLayer(selectedLayer.id, { locked: !selectedLayer.locked })}>{selectedLayer.locked ? "Unlock" : "Lock"}</Button>
              <Button size="sm" variant="outline" onClick={() => reorderLayer(selectedLayer.id, "up")}>Bring Front</Button>
              <Button size="sm" variant="outline" onClick={() => reorderLayer(selectedLayer.id, "down")}>Send Back</Button>
            </div>
            <Button variant="secondary" onClick={() => deleteLayer(selectedLayer.id)} className="w-full">Delete Layer</Button>
          </div>
        )}
      </aside>
    </div>
  );
}
