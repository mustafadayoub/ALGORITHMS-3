import { notFound } from "next/navigation";
import { getModuleBySlug } from "@/data/modules";
import { TreeModulePage } from "@/components/modules/GenericLectureModule";

export const dynamic = "force-dynamic";

export default async function TreeModuleRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mod = getModuleBySlug(slug);

  if (!mod || !mod.available) notFound();

  return <TreeModulePage module={mod} />;
}
