import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("appstore");

export default function AppStorePage() {
  return renderPlatformPage("appstore");
}
