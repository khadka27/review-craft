import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("facebook");

export default function FacebookPage() {
  return renderPlatformPage("facebook");
}
