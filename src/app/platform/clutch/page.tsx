import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("clutch");

export default function ClutchPage() {
  return renderPlatformPage("clutch");
}
