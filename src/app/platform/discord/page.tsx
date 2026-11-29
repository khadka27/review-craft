import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("discord");

export default function DiscordPage() {
  return renderPlatformPage("discord");
}
