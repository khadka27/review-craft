import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("booking");

export default function BookingPage() {
  return renderPlatformPage("booking");
}
