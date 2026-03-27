"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { PlusCircle, Library, Package, FolderOpen, Gem } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { templateSeed, canvasPresets } from "@/data/templates";
import products from "@/data/products.json";
import { createBlankDesign, createDesignFromTemplate } from "@/lib/design-factory";
import { getDesigns, upsertDesign } from "@/lib/storage";

export function DashboardPage() {
  const router = useRouter();
  const [savedDesigns, setSavedDesigns] = useState(() => getDesigns());

  const quickActions = useMemo(
    () => [
      { icon: PlusCircle, title: "New Design", description: "Start from a blank canvas" },
      { icon: Library, title: "Template Library", description: "Use prebuilt campaign templates" },
      { icon: FolderOpen, title: "Saved Designs", description: "Continue in-progress drafts" },
      { icon: Gem, title: "Brand Assets", description: "Logos, palettes, and approved visuals" },
      { icon: Package, title: "Product Library", description: "Insert products quickly in campaigns" },
    ],
    [],
  );

  const createNew = (presetId: string) => {
    const design = createBlankDesign(presetId);
    upsertDesign(design);
    setSavedDesigns(getDesigns());
    router.push(`/editor/${design.id}`);
  };

  const createFromTemplate = (templateId: string) => {
    const design = createDesignFromTemplate(templateId);
    upsertDesign(design);
    setSavedDesigns(getDesigns());
    router.push(`/editor/${design.id}`);
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl p-6">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Internal creative platform</p>
          <h1 className="text-3xl font-bold">Al Attar Creative Studio</h1>
        </div>
        <Button onClick={() => createNew(canvasPresets[0].id)}>
          <PlusCircle className="h-4 w-4" />
          New Design
        </Button>
      </header>

      <section className="mb-8 grid gap-4 md:grid-cols-5">
        {quickActions.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <item.icon className="h-6 w-6 text-primary" />
              <CardTitle className="mt-2">{item.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">{item.description}</CardContent>
          </Card>
        ))}
      </section>

      <section className="mb-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Template Library</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            {templateSeed.map((template) => (
              <button
                type="button"
                key={template.id}
                onClick={() => createFromTemplate(template.id)}
                className="flex items-center justify-between rounded-lg border p-3 text-left hover:bg-muted"
              >
                <div>
                  <p className="font-medium">{template.name}</p>
                  <p className="text-xs text-muted-foreground">{template.description}</p>
                </div>
                <span className="rounded bg-secondary px-2 py-1 text-xs">{template.category}</span>
              </button>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Saved Designs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {savedDesigns.length === 0 ? (
                <p className="text-sm text-muted-foreground">No designs yet. Start a new project.</p>
              ) : (
                savedDesigns.slice(0, 6).map((design) => (
                  <Link
                    href={`/editor/${design.id}`}
                    key={design.id}
                    className="flex items-center justify-between rounded-lg border p-3 hover:bg-muted"
                  >
                    <div>
                      <p className="text-sm font-medium">{design.name}</p>
                      <p className="text-xs text-muted-foreground">{new Date(design.updatedAt).toLocaleString()}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{design.width}×{design.height}</span>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Product Library</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              {products.slice(0, 6).map((product) => (
                <div key={product.id} className="rounded-lg border p-3">
                  <p className="text-xs text-muted-foreground">{product.category}</p>
                  <p className="text-sm font-medium">{product.name}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
