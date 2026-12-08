import type { Metadata } from "next";
import { SourceCoursePage } from "@/components/content/source-course-page";
import { getCourseSourceMetadata } from "@/lib/content/course-library";

export const metadata: Metadata = getCourseSourceMetadata("henri-iv");

export default function Page() {
  return <SourceCoursePage sourceId="henri-iv" />;
}
