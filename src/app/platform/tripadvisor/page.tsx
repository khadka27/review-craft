import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("tripadvisor");

export default function TripadvisorPage() {
  return renderPlatformPage("tripadvisor");
}
