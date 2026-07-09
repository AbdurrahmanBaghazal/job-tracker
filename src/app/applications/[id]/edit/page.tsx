import { ApplicationEdit } from "@/components/application-edit";

export default async function EditApplicationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return <ApplicationEdit id={id} />;
}
