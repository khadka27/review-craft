import { getRegionalMetadata, RegionalHubPage } from "@/components/seo/RegionalHubPage";

export const metadata = getRegionalMetadata("au");

export default function AustraliaHubPage() {
  return <RegionalHubPage code="au" />;
}
