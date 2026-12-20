import type { Metadata } from "next";
import CopyPage, { copyMetadata } from "@/components/CopyPage";
import { audiencePages } from "@/data/pageCopyAudience";

const copy = audiencePages["/co-op-condo-boards"];

export const metadata: Metadata = copyMetadata(copy);

export default function Page() {
  return <CopyPage copy={copy} kind="service" crumbs={[]} />;
}
