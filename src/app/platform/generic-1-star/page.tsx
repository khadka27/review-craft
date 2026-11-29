import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("generic1star");

export default function Generic1StarPage() {
  return renderPlatformPage("generic1star");
}
