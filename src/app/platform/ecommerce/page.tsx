import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("ecommerce");

export default function EcommercePage() {
  return renderPlatformPage("ecommerce");
}
