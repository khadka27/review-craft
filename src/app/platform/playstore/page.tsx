import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("playstore");

export default function PlaystorePage() {
  return renderPlatformPage("playstore");
}
