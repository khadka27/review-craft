import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("imdb");

export default function ImdbPage() {
  return renderPlatformPage("imdb");
}
