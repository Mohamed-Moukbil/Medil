import { CourseFilierePage } from "@/components/content/course-filiere-page";
import { filiereMetadata } from "@/lib/content/course-filieres";

export const metadata = filiereMetadata("pc");

export default function Page() {
  return <CourseFilierePage slug="pc" />;
}
