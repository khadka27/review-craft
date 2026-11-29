import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("bbb");

export default function BBBPage() {
  return renderPlatformPage("bbb");
}
