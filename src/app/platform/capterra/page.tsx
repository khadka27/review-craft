import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("capterra");

export default function CapterraPage() {
  return renderPlatformPage("capterra");
}
