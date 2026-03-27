import { EditorPage } from "@/features/editor/components/editor-page";

export default async function DesignEditorPage({ params }: { params: Promise<{ designId: string }> }) {
  const { designId } = await params;
  return <EditorPage designId={designId} />;
}
