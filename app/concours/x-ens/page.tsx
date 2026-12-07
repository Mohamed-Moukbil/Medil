import { ConcoursPageView } from "@/components/content/concours-page";
import { concoursMetadata } from "@/lib/content/concours-pages";

export const metadata = concoursMetadata("x-ens");

export default function Page() {
  return <ConcoursPageView slug="x-ens" />;
}
