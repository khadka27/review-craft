import { getRegionalMetadata, RegionalHubPage } from "@/components/seo/RegionalHubPage";

export const metadata = getRegionalMetadata("ca");

export default function CanadaHubPage() {
  return <RegionalHubPage code="ca" />;
}
