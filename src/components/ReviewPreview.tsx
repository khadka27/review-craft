import { ReviewData } from "@/types/review";
import dynamic from "next/dynamic";

import { RedditReview } from "./platforms/RedditReview";
import { TwitterReview } from "./platforms/TwitterReview";
import { InstagramReview } from "./platforms/InstagramReview";
import { TrustpilotReview } from "./platforms/TrustpilotReview";
import { FacebookReview } from "./platforms/FacebookReview";
import { GoogleReview } from "./platforms/GoogleReview";
import { YelpReview } from "./platforms/YelpReview";
import { AmazonReview } from "./platforms/AmazonReview";
import { TestimonialReview } from "./platforms/TestimonialReview";
const YoutubeReview = dynamic(() => import("./platforms/YoutubeReview").then(m => m.YoutubeReview), { ssr: true });
const LinkedinReview = dynamic(() => import("./platforms/LinkedinReview").then(m => m.LinkedinReview), { ssr: true });
const TiktokReview = dynamic(() => import("./platforms/TiktokReview").then(m => m.TiktokReview), { ssr: true });
const DiscordReview = dynamic(() => import("./platforms/DiscordReview").then(m => m.DiscordReview), { ssr: true });
const SteamReview = dynamic(() => import("./platforms/SteamReview").then(m => m.SteamReview), { ssr: true });
const ImdbReview = dynamic(() => import("./platforms/ImdbReview").then(m => m.ImdbReview), { ssr: true });
const GenericEcomReview = dynamic(() => import("./platforms/GenericEcomReview").then(m => m.GenericEcomReview), { ssr: true });
const FlipkartReview = dynamic(() => import("./platforms/FlipkartReview").then(m => m.FlipkartReview), { ssr: true });
const PlaystoreReview = dynamic(() => import("./platforms/PlaystoreReview").then(m => m.PlaystoreReview), { ssr: true });
const ClutchReview = dynamic(() => import("./platforms/ClutchReview").then(m => m.ClutchReview), { ssr: true });
const BBBReview = dynamic(() => import("./platforms/BBBReview").then(m => m.BBBReview), { ssr: true });
const ConsumerReportsReview = dynamic(() => import("./platforms/ConsumerReportsReview").then(m => m.ConsumerReportsReview), { ssr: true });
const G2Review = dynamic(() => import("./platforms/G2Review").then(m => m.G2Review), { ssr: true });
const CapterraReview = dynamic(() => import("./platforms/CapterraReview").then(m => m.CapterraReview), { ssr: true });
const AngiReview = dynamic(() => import("./platforms/AngiReview").then(m => m.AngiReview), { ssr: true });
const AppstoreReview = dynamic(() => import("./platforms/AppstoreReview").then(m => m.AppstoreReview), { ssr: true });
const AirbnbReview = dynamic(() => import("./platforms/AirbnbReview").then(m => m.AirbnbReview), { ssr: true });
const TripadvisorReview = dynamic(() => import("./platforms/TripadvisorReview").then(m => m.TripadvisorReview), { ssr: true });
const ShopifyReview = dynamic(() => import("./platforms/ShopifyReview").then(m => m.ShopifyReview), { ssr: true });
const FiverrReview = dynamic(() => import("./platforms/FiverrReview").then(m => m.FiverrReview), { ssr: true });
const BookingReview = dynamic(() => import("./platforms/BookingReview").then(m => m.BookingReview), { ssr: true });
const EbayReview = dynamic(() => import("./platforms/EbayReview").then(m => m.EbayReview), { ssr: true });
const WalmartReview = dynamic(() => import("./platforms/WalmartReview").then(m => m.WalmartReview), { ssr: true });
const BestbuyReview = dynamic(() => import("./platforms/BestbuyReview").then(m => m.BestbuyReview), { ssr: true });
const EtsyReview = dynamic(() => import("./platforms/EtsyReview").then(m => m.EtsyReview), { ssr: true });
const AliexpressReview = dynamic(() => import("./platforms/AliexpressReview").then(m => m.AliexpressReview), { ssr: true });
const AlibabaReview = dynamic(() => import("./platforms/AlibabaReview").then(m => m.AlibabaReview), { ssr: true });
const DarazReview = dynamic(() => import("./platforms/DarazReview").then(m => m.DarazReview), { ssr: true });
const Generic5StarReview = dynamic(() => import("./platforms/Generic5StarReview").then(m => m.Generic5StarReview), { ssr: true });
const Generic1StarReview = dynamic(() => import("./platforms/Generic1StarReview").then(m => m.Generic1StarReview), { ssr: true });
// Australia (AU) & China / Traveller (CN) Review Platforms
const ProductReviewAUReview = dynamic(() => import("./platforms/ProductReviewAUReview").then(m => m.ProductReviewAUReview), { ssr: true });
const HipagesReview = dynamic(() => import("./platforms/HipagesReview").then(m => m.HipagesReview), { ssr: true });
const AirtaskerReview = dynamic(() => import("./platforms/AirtaskerReview").then(m => m.AirtaskerReview), { ssr: true });
const OneflareReview = dynamic(() => import("./platforms/OneflareReview").then(m => m.OneflareReview), { ssr: true });
const WordOfMouthReview = dynamic(() => import("./platforms/WordOfMouthReview").then(m => m.WordOfMouthReview), { ssr: true });
const DianpingReview = dynamic(() => import("./platforms/DianpingReview").then(m => m.DianpingReview), { ssr: true });
const TripcomReview = dynamic(() => import("./platforms/TripcomReview").then(m => m.TripcomReview), { ssr: true });
const XiaohongshuReview = dynamic(() => import("./platforms/XiaohongshuReview").then(m => m.XiaohongshuReview), { ssr: true });
const TaobaoReview = dynamic(() => import("./platforms/TaobaoReview").then(m => m.TaobaoReview), { ssr: true });
const JDReview = dynamic(() => import("./platforms/JDReview").then(m => m.JDReview), { ssr: true });
// Phase 1 & 2 Expansion Platforms
const PinterestReview = dynamic(() => import("./platforms/ExpansionSocialPlatforms").then(m => m.PinterestReview), { ssr: true });
const ThreadsReview = dynamic(() => import("./platforms/ExpansionSocialPlatforms").then(m => m.ThreadsReview), { ssr: true });
const TwitchReview = dynamic(() => import("./platforms/ExpansionSocialPlatforms").then(m => m.TwitchReview), { ssr: true });
const BlueskyReview = dynamic(() => import("./platforms/ExpansionSocialPlatforms").then(m => m.BlueskyReview), { ssr: true });
const GlassdoorReview = dynamic(() => import("./platforms/ExpansionWorkplacePlatforms").then(m => m.GlassdoorReview), { ssr: true });
const IndeedReview = dynamic(() => import("./platforms/ExpansionWorkplacePlatforms").then(m => m.IndeedReview), { ssr: true });
const TemuReview = dynamic(() => import("./platforms/ExpansionCommercePlatforms").then(m => m.TemuReview), { ssr: true });
const SHEINReview = dynamic(() => import("./platforms/ExpansionCommercePlatforms").then(m => m.SHEINReview), { ssr: true });
const TargetReview = dynamic(() => import("./platforms/ExpansionCommercePlatforms").then(m => m.TargetReview), { ssr: true });
const CostcoReview = dynamic(() => import("./platforms/ExpansionCommercePlatforms").then(m => m.CostcoReview), { ssr: true });
const VintedReview = dynamic(() => import("./platforms/ExpansionCommercePlatforms").then(m => m.VintedReview), { ssr: true });
const ProductHuntReview = dynamic(() => import("./platforms/ExpansionServiceB2BPlatforms").then(m => m.ProductHuntReview), { ssr: true });
const HouzzReview = dynamic(() => import("./platforms/ExpansionServiceB2BPlatforms").then(m => m.HouzzReview), { ssr: true });
const ReviewsIOReview = dynamic(() => import("./platforms/ExpansionServiceB2BPlatforms").then(m => m.ReviewsIOReview), { ssr: true });
import { Download, Copy, RefreshCw, Loader2 } from "lucide-react";
import {
  downloadReviewAsImage,
  copyToClipboard,
  preloadImagesForDownload,
} from "@/utils/downloadUtils";
import { useState } from "react";
import { useToast } from "@/components/ui/Toast";
import { trackExportDownload } from "@/utils/analytics";

interface ReviewPreviewProps {
  reviewData: ReviewData;
  onRefresh: () => void;
  largeTextMode?: boolean;
  hideControls?: boolean;
}

export const ReviewPreview = ({
  reviewData,
  onRefresh,
  largeTextMode = false,
  hideControls = false,
}: ReviewPreviewProps) => {
  const { success, error: toastError } = useToast();
  const [isDownloading, setIsDownloading] = useState(false);
  const [isCopying, setIsCopying] = useState(false);
  const [includeExif, setIncludeExif] = useState(false);
  const isMobileView = (reviewData.deviceViewMode || "desktop") === "mobile";

  const renderPlatformReview = () => {
    const props = { data: reviewData };

    switch (reviewData.platform) {
      case "reddit":
        return <RedditReview {...props} />;
      case "twitter":
        return <TwitterReview {...props} />;
      case "instagram":
        return <InstagramReview {...props} />;
      case "trustpilot":
        return <TrustpilotReview {...props} />;
      case "google":
      case "google-au":
        return <GoogleReview {...props} />;
      case "facebook":
        return <FacebookReview {...props} />;
      case "yelp":
        return <YelpReview {...props} />;
      case "amazon":
        return <AmazonReview {...props} />;
      case "youtube":
        return <YoutubeReview {...props} />;
      case "linkedin":
        return <LinkedinReview {...props} />;
      case "tiktok":
        return <TiktokReview {...props} />;
      case "discord":
        return <DiscordReview {...props} />;
      case "steam":
        return <SteamReview {...props} />;
      case "imdb":
        return <ImdbReview {...props} />;
      case "airbnb":
        return <AirbnbReview {...props} />;
      case "tripadvisor":
        return <TripadvisorReview {...props} />;
      case "shopify":
        return <ShopifyReview {...props} />;
      case "playstore":
        return <PlaystoreReview {...props} />;
      case "clutch":
        return <ClutchReview {...props} />;
      case "bbb":
        return <BBBReview {...props} />;
      case "consumerreports":
        return <ConsumerReportsReview {...props} />;
      case "g2":
        return <G2Review {...props} />;
      case "capterra":
        return <CapterraReview {...props} />;
      case "angi":
        return <AngiReview {...props} />;
      case "appstore":
        return <AppstoreReview {...props} />;
      case "fiverr":
        return <FiverrReview {...props} />;
      case "booking":
        return <BookingReview {...props} />;
      case "flipkart":
        return <FlipkartReview {...props} />;
      case "daraz":
        return <DarazReview {...props} />;
      case "ebay":
        return <EbayReview {...props} />;
      case "walmart":
        return <WalmartReview {...props} />;
      case "bestbuy":
        return <BestbuyReview {...props} />;
      case "etsy":
        return <EtsyReview {...props} />;
      case "aliexpress":
        return <AliexpressReview {...props} />;
      case "alibaba":
        return <AlibabaReview {...props} />;
      case "ecommerce":
        return <GenericEcomReview {...props} />;
      case "testimonial":
        return <TestimonialReview {...props} />;
      case "generic5star":
        return <Generic5StarReview {...props} />;
      case "generic1star":
        return <Generic1StarReview {...props} />;
      case "productreview":
        return <ProductReviewAUReview {...props} />;
      case "hipages":
        return <HipagesReview {...props} />;
      case "airtasker":
        return <AirtaskerReview {...props} />;
      case "oneflare":
        return <OneflareReview {...props} />;
      case "wordofmouth":
        return <WordOfMouthReview {...props} />;
      case "dianping":
        return <DianpingReview {...props} />;
      case "tripcom":
        return <TripcomReview {...props} />;
      case "xiaohongshu":
        return <XiaohongshuReview {...props} />;
      case "taobao":
        return <TaobaoReview {...props} />;
      case "jd":
        return <JDReview {...props} />;
      case "pinterest":
        return <PinterestReview {...props} />;
      case "threads":
        return <ThreadsReview {...props} />;
      case "twitch":
        return <TwitchReview {...props} />;
      case "bluesky":
        return <BlueskyReview {...props} />;
      case "glassdoor":
        return <GlassdoorReview {...props} />;
      case "indeed":
        return <IndeedReview {...props} />;
      case "temu":
        return <TemuReview {...props} />;
      case "shein":
        return <SHEINReview {...props} />;
      case "target":
        return <TargetReview {...props} />;
      case "costco":
        return <CostcoReview {...props} />;
      case "vinted":
        return <VintedReview {...props} />;
      case "product-hunt":
        return <ProductHuntReview {...props} />;
      case "houzz":
        return <HouzzReview {...props} />;
      case "reviews-io":
        return <ReviewsIOReview {...props} />;
      default:
        return <div>Platform not supported</div>;
    }
  };

  const handleDownload = async (format: "png" | "jpeg" | "webp" = "png") => {
    if (isDownloading) return;

    setIsDownloading(true);
    try {
      // Ensure the review data exists
      if (!reviewData || !reviewData.platform) {
        throw new Error("Review data is not available");
      }

      // Wait a bit to ensure component is fully rendered
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Preload all images to ensure they're ready for download
      console.log("🖼️ Preloading images before download...");
      const preloadSuccess = await preloadImagesForDownload("review-preview");

      if (!preloadSuccess) {
        console.warn(
          "⚠️ Some images failed to preload, but continuing with download",
        );
      }

      // Additional wait after preloading to ensure everything is rendered
      await new Promise((resolve) => setTimeout(resolve, 500));

      await downloadReviewAsImage(
        "review-preview",
        `${reviewData.platform}-review`,
        format,
        includeExif,
        isMobileView,
      );

      trackExportDownload(reviewData.platform, format);

      // Show success feedback
      const finalFormat = format.toUpperCase();
      success(`${finalFormat} downloaded successfully!${includeExif ? " (with EXIF metadata)" : ""}`);

      // Small delay to show success state
      await new Promise((resolve) => setTimeout(resolve, 500));
    } catch (error) {
      console.error("Failed to download image:", error);
      const message =
        error instanceof Error ? error.message : "Unknown error occurred";

      // Provide more helpful error messages based on common issues
      let userMessage = `Download failed: ${message}`;

      if (message.includes("CORS") || message.includes("cross-origin")) {
        userMessage =
          "Download failed due to image loading restrictions. The image will be generated with a fallback avatar.";
      } else if (message.includes("network") || message.includes("timeout")) {
        userMessage =
          "Download failed due to network issues. Please check your connection and try again.";
      } else if (message.includes("tainted") || message.includes("security")) {
        userMessage =
          "Download completed with a generated avatar due to browser security restrictions.";
      }

      toastError(userMessage);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCopy = async () => {
    if (isCopying) return;

    setIsCopying(true);
    try {
      // Preload images before copying to clipboard
      console.log("🖼️ Preloading images before copying...");
      const preloadSuccess = await preloadImagesForDownload("review-preview");

      if (!preloadSuccess) {
        console.warn(
          "⚠️ Some images failed to preload, but continuing with copy",
        );
      }

      // Additional wait to ensure everything is rendered
      await new Promise((resolve) => setTimeout(resolve, 300));

      await copyToClipboard("review-preview", includeExif, isMobileView);
      success(`Review copied to clipboard!${includeExif ? " (with EXIF metadata)" : ""}`);
      // Small delay to show success state
      await new Promise((resolve) => setTimeout(resolve, 500));
    } catch (error) {
      console.error("Failed to copy to clipboard:", error);
      const message =
        error instanceof Error ? error.message : "Unknown error occurred";
      toastError(`Copy failed: ${message}`);
    } finally {
      setIsCopying(false);
    }
  };

  return (
    <div className="w-full">
      {!hideControls && (
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div className="flex items-center justify-center sm:justify-start gap-2.5">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
            Live Preview
          </h2>
          <span
            className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
              ["google", "reddit", "discord", "steam"].includes(reviewData.platform)
                ? "bg-slate-900 text-slate-100 border-slate-700"
                : "bg-slate-100 text-slate-700 border-slate-200"
            }`}
          >
            {["google", "reddit", "discord", "steam"].includes(reviewData.platform)
              ? "Dark Card Style"
              : "Light Card Style"}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <label className="col-span-2 sm:col-span-1 flex items-center justify-center sm:justify-start gap-2 cursor-pointer bg-white border border-gray-300 px-3 py-2 rounded-lg hover:bg-gray-50 transition-all duration-200 select-none text-sm text-gray-800">
            <input
              type="checkbox"
              checked={includeExif}
              onChange={(e) => setIncludeExif(e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
            />
            <span className="font-semibold whitespace-nowrap text-gray-800">Add EXIF Metadata</span>
          </label>
          <button
            type="button"
            aria-label="Generate random review content"
            onClick={onRefresh}
            className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200 text-sm sm:text-base"
          >
            <RefreshCw size={14} className="sm:w-4 sm:h-4" />
            <span className="whitespace-nowrap">Refresh</span>
          </button>
          <button
            type="button"
            aria-label="Copy review mockup to clipboard"
            onClick={handleCopy}
            disabled={isCopying}
            className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 text-sm sm:text-base"
          >
            {isCopying ? (
              <Loader2 size={14} className="sm:w-4 sm:h-4 animate-spin" />
            ) : (
              <Copy size={14} className="sm:w-4 sm:h-4" />
            )}
            <span className="whitespace-nowrap">
              {isCopying ? "Copying..." : "Copy"}
            </span>
          </button>
          <div className="col-span-2 sm:col-span-1 relative group">
            <button
              type="button"
              aria-label="Download review mockup image"
              onClick={() => handleDownload("png")}
              disabled={isDownloading}
              className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 text-sm sm:text-base w-full sm:w-auto"
            >
              {isDownloading ? (
                <Loader2 size={14} className="sm:w-4 sm:h-4 animate-spin" />
              ) : (
                <Download size={14} className="sm:w-4 sm:h-4" />
              )}
              <span className="whitespace-nowrap">
                {isDownloading ? "Downloading..." : "Download"}
              </span>
            </button>
            <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10 min-w-full">
              <button
                type="button"
                aria-label="Download PNG image"
                onClick={() => handleDownload("png")}
                disabled={isDownloading}
                className="block w-full px-3 sm:px-4 py-2 text-left text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
              >
                PNG
              </button>
              <button
                type="button"
                aria-label="Download JPEG image"
                onClick={() => handleDownload("jpeg")}
                disabled={isDownloading}
                className="block w-full px-3 sm:px-4 py-2 text-left text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
              >
                JPEG
              </button>
              <button
                type="button"
                aria-label="Download WEBP image"
                onClick={() => handleDownload("webp")}
                disabled={isDownloading}
                className="block w-full px-3 sm:px-4 py-2 text-left text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
              >
                WEBP
              </button>
            </div>
          </div>
        </div>
      </div>
      )}

      <div className={`flex justify-center items-center w-full ${hideControls ? "p-2" : "min-h-[300px]"}`}>
        <div
          id="review-preview"
          className={`w-full overflow-hidden rounded-xl border border-slate-200/80 bg-white ${
            hideControls
              ? "max-w-full"
              : ["clutch", "bbb", "consumerreports", "g2", "capterra", "angi", "reddit"].includes(reviewData.platform)
                ? (isMobileView ? "max-w-[390px]" : "max-w-full")
                : isMobileView
                  ? "max-w-[390px]"
                  : "max-w-2xl"
          }`}
          style={{
            margin: "0",
          }}
        >
          <div className={`w-full overflow-x-auto ${largeTextMode ? "text-[115%] leading-relaxed" : ""}`}>{renderPlatformReview()}</div>
        </div>
      </div>
    </div>
  );
};
