import type { Metadata } from "next";
import CopyPage, { copyMetadata } from "@/components/CopyPage";
import { pageCopy } from "@/data/pageCopy";

const copy = pageCopy["/brownstone-restoration"];

export const metadata: Metadata = copyMetadata(copy);

export default function Page() {
  return <CopyPage copy={copy} kind="service" crumbs={[{ name: "Services", href: "/services" }, { name: "Masonry", href: "/services/masonry-work" }]} />;
}
