import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("consumerreports");

export default function ConsumerReportsPage() {
  return renderPlatformPage("consumerreports");
}
