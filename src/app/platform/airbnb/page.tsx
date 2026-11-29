import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("airbnb");

export default function AirbnbPage() {
  return renderPlatformPage("airbnb");
}
