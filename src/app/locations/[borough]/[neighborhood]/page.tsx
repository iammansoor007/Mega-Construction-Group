import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CopyPage, { copyMetadata } from "@/components/CopyPage";
import { neighborhoodPages } from "@/data/pageCopyLocal";

type Props = { params: Promise<{ borough: string; neighborhood: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(neighborhoodPages).map((p) => {
    const [, , borough, neighborhood] = p.split("/");
    return { borough, neighborhood };
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { borough, neighborhood } = await params;
  const copy = neighborhoodPages[`/locations/${borough}/${neighborhood}`];
  return copy ? copyMetadata(copy) : {};
}

export default async function Page({ params }: Props) {
  const { borough, neighborhood } = await params;
  const copy = neighborhoodPages[`/locations/${borough}/${neighborhood}`];
  if (!copy) notFound();
  return <CopyPage copy={copy} kind="service" crumbs={[{ name: "Locations", href: "/locations" }, copy.parent]} />;
}
