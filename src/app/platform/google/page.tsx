import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("google");

export default function GooglePage() {
  return renderPlatformPage("google");
}
