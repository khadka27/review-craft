import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("instagram");

export default function InstagramPage() {
  return renderPlatformPage("instagram");
}
