import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("angi");

export default function AngiPage() {
  return renderPlatformPage("angi");
}
