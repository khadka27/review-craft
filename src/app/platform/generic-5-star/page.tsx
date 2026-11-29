import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("generic5star");

export default function Generic5StarPage() {
  return renderPlatformPage("generic5star");
}
