import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("shopify");

export default function ShopifyPage() {
  return renderPlatformPage("shopify");
}
