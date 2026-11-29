import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("steam");

export default function SteamPage() {
  return renderPlatformPage("steam");
}
