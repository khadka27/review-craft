import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("g2");

export default function G2Page() {
  return renderPlatformPage("g2");
}
