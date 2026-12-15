import React, { useRef, useState } from "react";
import { format } from "date-fns";
import { Upload, X } from "lucide-react";
import type { ReviewData } from "@/types/review";
import { getPlatformTokens } from "@/design-tokens/platforms";
import {
  ProductInformation,
  RatingDisplay,
  ReviewContent,
  ReviewerAvatar,
} from "@/components/platforms/primitives/ReviewPrimitives";

interface AmazonReviewProps {
  data: ReviewData;
  onImageAdd?: (images: string[]) => void;
  allowImageUpload?: boolean;
}

export const AmazonReview: React.FC<AmazonReviewProps> = ({
  data,
  onImageAdd,
  allowImageUpload = false,
}) => {
  const tokens = getPlatformTokens("amazon");
  const [uploadedImages, setUploadedImages] = useState<string[]>(data.images || []);
  const [imageUrl, setImageUrl] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  let reviewDateStr = "December 15, 2026";
  try {
    reviewDateStr = format(data.date, "MMMM d, yyyy");
  } catch {}

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;
    const newImages: string[] = [];
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        newImages.push(result);
        if (newImages.length === files.length) {
          const updated = [...uploadedImages, ...newImages];
          setUploadedImages(updated);
          onImageAdd?.(updated);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleUrlAdd = () => {
    if (!imageUrl.trim()) return;
    const updated = [...uploadedImages, imageUrl.trim()];
    setUploadedImages(updated);
    onImageAdd?.(updated);
    setImageUrl("");
  };

  const removeImage = (index: number) => {
    const updated = uploadedImages.filter((_, i) => i !== index);
    setUploadedImages(updated);
    onImageAdd?.(updated);
  };

  const gallery = (data.images && data.images.length > 0 ? data.images : uploadedImages) || [];

  return (
    <div
      className="w-full max-w-2xl mx-auto"
      style={{
        fontFamily: tokens.typography.fontFamily,
        backgroundColor: tokens.colors.surface,
        color: tokens.colors.text,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: `${tokens.radius.card}px`,
        padding: `${tokens.spacing.lg}px`,
      }}
    >
      {/* Profile row */}
      <div className="flex items-center gap-2.5 mb-2.5">
        <ReviewerAvatar
          name={data.name || "Sample Customer"}
          src={data.avatar}
          size={tokens.dimensions.avatar}
          backgroundColor="#232f3e"
          textColor="#ffffff"
        />
        <span
          className="truncate"
          style={{ fontSize: "13.5px", fontWeight: 500, color: tokens.colors.text }}
        >
          {data.name}
        </span>
      </div>

      {/* Star rating + Title */}
      <div className="flex items-center gap-2 flex-wrap mb-1">
        <RatingDisplay
          rating={data.rating || 5}
          variant="amazon-stars"
          size={16}
          textColor={tokens.colors.text}
        />
        {data.title && (
          <span
            className="break-words"
            style={{ fontSize: "14px", fontWeight: 700, color: tokens.colors.text }}
          >
            {data.title}
          </span>
        )}
      </div>

      <div className="space-y-0.5 mb-2.5">
        <ProductInformation
          label={`Reviewed on ${reviewDateStr}`}
          color={tokens.colors.secondaryText}
        />
        <div className="flex items-center gap-2 flex-wrap text-[12px]">
          {data.productVariation && (
            <span style={{ color: tokens.colors.secondaryText }}>{data.productVariation}</span>
          )}
          {data.verified && (
            <span style={{ color: tokens.colors.accent, fontWeight: 700 }}>
              Sample Tag Enabled
            </span>
          )}
        </div>
      </div>

      <div className="mb-3">
        <ReviewContent text={data.content} color={tokens.colors.text} />
      </div>

      {allowImageUpload && (
        <div className="mb-4 space-y-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            multiple
            accept="image/*"
            className="hidden"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded text-xs text-gray-700 hover:bg-gray-50"
            >
              <Upload size={14} />
              Upload Images
            </button>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Or paste image URL"
              className="flex-1 min-w-[160px] px-2.5 py-1.5 border border-gray-300 rounded text-xs"
            />
            <button
              type="button"
              onClick={handleUrlAdd}
              disabled={!imageUrl.trim()}
              className="px-3 py-1.5 bg-orange-500 text-white rounded text-xs font-medium disabled:bg-gray-300"
            >
              Add
            </button>
          </div>
        </div>
      )}

      {gallery.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {gallery.map((image, index) => (
            <div key={`${image}-${index}`} className="relative">
              <img
                src={image}
                alt={`Review attachment ${index + 1}`}
                className="w-16 h-16 object-cover rounded border border-gray-200"
              />
              {allowImageUpload && (
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  aria-label="Remove attachment"
                  className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center"
                >
                  <X size={12} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <div
        className="pt-3 border-t flex items-center gap-3"
        style={{ borderColor: tokens.colors.border }}
      >
        <button
          type="button"
          className="px-4 py-1.5 rounded-full text-xs font-medium border"
          style={{
            borderColor: tokens.colors.border,
            color: tokens.colors.text,
            backgroundColor: "#ffffff",
          }}
        >
          Helpful{data.likes > 0 ? ` (${data.likes})` : ""}
        </button>
        <span style={{ fontSize: "12px", color: tokens.colors.secondaryText }}>Report</span>
      </div>
    </div>
  );
};
