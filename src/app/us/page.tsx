import { getRegionalMetadata, RegionalHubPage } from "@/components/seo/RegionalHubPage";

export const metadata = getRegionalMetadata("us");

export default function UnitedStatesHubPage() {
  return <RegionalHubPage code="us" />;
}
