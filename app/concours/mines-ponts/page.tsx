import { ConcoursPageView } from "@/components/content/concours-page";
import { concoursMetadata } from "@/lib/content/concours-pages";

export const metadata = concoursMetadata("mines-ponts");

export default function Page() {
  return <ConcoursPageView slug="mines-ponts" />;
}
