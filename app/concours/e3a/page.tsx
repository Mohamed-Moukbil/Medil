import { ConcoursPageView } from "@/components/content/concours-page";
import { concoursMetadata } from "@/lib/content/concours-pages";

export const metadata = concoursMetadata("e3a");

export default function Page() {
  return <ConcoursPageView slug="e3a" />;
}
