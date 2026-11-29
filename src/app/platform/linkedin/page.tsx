import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("linkedin");

export default function LinkedinPage() {
  return renderPlatformPage("linkedin");
}
