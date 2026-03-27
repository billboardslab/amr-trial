"use client";

import dynamic from "next/dynamic";

const EditorWorkspace = dynamic(
  () => import("@/features/editor/components/editor-workspace").then((mod) => mod.EditorWorkspace),
  { ssr: false, loading: () => <div className="p-8">Loading editor...</div> },
);

export function EditorPage({ designId }: { designId: string }) {
  return <EditorWorkspace designId={designId} />;
}
