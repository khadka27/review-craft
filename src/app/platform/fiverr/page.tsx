import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("fiverr");

export default function FiverrPage() {
  return renderPlatformPage("fiverr");
}
