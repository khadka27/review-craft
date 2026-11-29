import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("trustpilot");

export default function TrustpilotPage() {
  return renderPlatformPage("trustpilot");
}
