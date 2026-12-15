import { getRegionalMetadata, RegionalHubPage } from "@/components/seo/RegionalHubPage";

export const metadata = getRegionalMetadata("gb");

export default function UnitedKingdomHubPage() {
  return <RegionalHubPage code="gb" />;
}
