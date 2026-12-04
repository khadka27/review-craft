import { ReviewData, Platform } from "@/types/review";
import {
  generateRandomReviewData,
  platformStyles,
} from "@/utils/dataGenerator";
import { getPlatformIcon } from "@/components/SocialMediaIcons";
import { trackPlatformSwitch, trackFeatureUse } from "@/utils/analytics";
import {
  Shuffle,
  User,
  Calendar,
  MessageSquare,
  Star,
  Upload,
  X,
  ImageIcon,
  Search,
  ChevronDown,
  Check,
  Loader2,
} from "lucide-react";
import { useState, useRef, useEffect, useMemo } from "react";

interface ReviewFormProps {
  reviewData: ReviewData;
  onUpdate: (data: Partial<ReviewData>) => void;
  onGenerateRandom: () => void;
  showPlatformSelector?: boolean;
  platformCategory?: "social" | "ecommerce" | "professional" | "entertainment" | "business";
}

const ECOMMERCE_PLATFORMS = [
  "amazon",
  "ebay",
  "walmart",
  "bestbuy",
  "etsy",
  "aliexpress",
  "alibaba",
  "daraz",
  "flipkart",
  "ecommerce",
];

export const ReviewForm = ({
  reviewData,
  onUpdate,
  onGenerateRandom,
  showPlatformSelector = true,
  platformCategory,
}: ReviewFormProps) => {
  const [imageUrl, setImageUrl] = useState("");
  const [avatarType, setAvatarType] = useState<"api" | "default" | "custom">(
    "api",
  );
  const [customAvatarUrl, setCustomAvatarUrl] = useState("");
  const [platformDropdownOpen, setPlatformDropdownOpen] = useState(false);
  const [platformQuery, setPlatformQuery] = useState("");
  const [isAvatarLoading, setIsAvatarLoading] = useState(false);
  const [isDraggingImages, setIsDraggingImages] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const platformDropdownRef = useRef<HTMLDivElement>(null);
  const platformSearchInputRef = useRef<HTMLInputElement>(null);

  const availablePlatforms = useMemo(() => {
    return Object.entries(platformStyles).filter(([key]) => {
      if (!platformCategory) return true;
      if (platformCategory === "ecommerce") {
        return ECOMMERCE_PLATFORMS.includes(key);
      }
      return true;
    });
  }, [platformCategory]);

  const filteredPlatforms = useMemo(() => {
    const q = platformQuery.trim().toLowerCase();
    if (!q) return availablePlatforms;
    return availablePlatforms.filter(
      ([key, style]) =>
        style.name.toLowerCase().includes(q) || key.toLowerCase().includes(q),
    );
  }, [availablePlatforms, platformQuery]);

  useEffect(() => {
    if (!platformDropdownOpen) return;
    platformSearchInputRef.current?.focus();

    const handleClickOutside = (event: MouseEvent) => {
      if (
        platformDropdownRef.current &&
        !platformDropdownRef.current.contains(event.target as Node)
      ) {
        setPlatformDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPlatformDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [platformDropdownOpen]);

  const handleInputChange = (field: keyof ReviewData, value: any) => {
    // Track platform changes
    if (field === "platform" && value !== reviewData.platform) {
      trackPlatformSwitch(reviewData.platform, value);
    }
    onUpdate({ [field]: value });
  };

  const generateRandomForField = async (field: keyof ReviewData) => {
    if (field === "avatar") {
      setIsAvatarLoading(true);
    }
    try {
      const randomData = await generateRandomReviewData(reviewData.platform);
      if (randomData[field] !== undefined) {
        onUpdate({ [field]: randomData[field] });
        trackFeatureUse(`random_${field}`);
      }
    } finally {
      if (field === "avatar") {
        setIsAvatarLoading(false);
      }
    }
  };

  const processImageFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const imageFiles = Array.from(files).filter((f) =>
      f.type.startsWith("image/"),
    );
    if (imageFiles.length === 0) return;

    const currentImages = reviewData.images || [];
    const newImages: string[] = [];

    imageFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        newImages.push(result);
        if (newImages.length === imageFiles.length) {
          handleInputChange("images", [...currentImages, ...newImages]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    processImageFiles(event.target.files);
    event.target.value = "";
  };

  const handleImageDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDraggingImages(false);
    processImageFiles(event.dataTransfer.files);
  };

  const handleUrlAdd = () => {
    if (imageUrl.trim()) {
      const currentImages = reviewData.images || [];
      const updatedImages = [...currentImages, imageUrl.trim()];
      handleInputChange("images", updatedImages);
      setImageUrl("");
    }
  };

  const removeImage = (index: number) => {
    const currentImages = reviewData.images || [];
    const updatedImages = currentImages.filter((_, i) => i !== index);
    handleInputChange("images", updatedImages);
  };

  const handleAvatarTypeChange = (type: "api" | "default" | "custom") => {
    setAvatarType(type);
    if (type === "default") {
      handleInputChange("avatar", "/images/default-avatar.svg");
    } else if (type === "api") {
      // Keep current API avatar or generate new one
      if (
        !reviewData.avatar ||
        reviewData.avatar === "/images/default-avatar.svg" ||
        reviewData.avatar === "/images/default-avatar.jpg"
      ) {
        generateRandomForField("avatar");
      }
    }
  };

  const handleCustomAvatarUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setCustomAvatarUrl(result);
        handleInputChange("avatar", result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCustomAvatarUrl = () => {
    if (customAvatarUrl.trim()) {
      handleInputChange("avatar", customAvatarUrl.trim());
    }
  };

  const isFacebookPostMode =
    reviewData.platform === "facebook" &&
    (reviewData.facebookContentType || "post") === "post";
  const isInstagramPostMode =
    reviewData.platform === "instagram" &&
    (reviewData.instagramContentType || "post") === "post";

  let contentLabel = "Review Content";
  let contentPlaceholder = "Enter review content";
  if (reviewData.platform === "facebook") {
    contentLabel = isFacebookPostMode ? "Post Content" : "Comment";
    contentPlaceholder = isFacebookPostMode
      ? "Enter post content"
      : "Enter comment";
  } else if (reviewData.platform === "instagram") {
    contentLabel = isInstagramPostMode ? "Post Caption" : "Comment Text";
    contentPlaceholder = isInstagramPostMode
      ? "Enter post caption..."
      : "Enter comment text...";
  }

  return (
    <div className="w-full space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800 text-center sm:text-left">
          Review Generator
        </h2>
        <button
          type="button"
          onClick={onGenerateRandom}
          className="flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 bg-[#6366F1] hover:bg-[#4F46E5] text-white font-medium rounded-lg shadow-sm transition-colors cursor-pointer text-sm sm:text-base"
        >
          <Shuffle size={14} className="sm:w-4 sm:h-4" />
          <span className="whitespace-nowrap">Generate Random</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {/* Searchable Platform Selection with Icons */}
        {showPlatformSelector && (
          <div className="space-y-2 relative" ref={platformDropdownRef}>
            <label
              htmlFor="platform"
              className="block text-xs sm:text-sm font-semibold text-gray-700"
            >
              {platformCategory
                ? `${platformCategory.charAt(0).toUpperCase() + platformCategory.slice(1)} Platform`
                : "Platform"}
            </label>
            <button
              id="platform"
              type="button"
              aria-haspopup="listbox"
              aria-expanded={platformDropdownOpen}
              onClick={() => {
                setPlatformDropdownOpen((prev) => !prev);
                setPlatformQuery("");
              }}
              className="w-full flex items-center justify-between gap-2 p-2.5 sm:p-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm sm:text-base text-left cursor-pointer hover:border-gray-400"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="shrink-0">
                  {getPlatformIcon(reviewData.platform, 18)}
                </span>
                <span className="truncate font-medium text-gray-900">
                  {platformStyles[reviewData.platform].name}
                </span>
              </span>
              <ChevronDown
                size={16}
                className={`text-gray-500 shrink-0 transition-transform ${
                  platformDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {platformDropdownOpen && (
              <div className="absolute z-40 left-0 right-0 mt-1 rounded-xl border border-gray-200 bg-white shadow-lg overflow-hidden">
                <div className="p-2 border-b border-gray-100 bg-slate-50">
                  <div className="relative">
                    <Search
                      size={14}
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      ref={platformSearchInputRef}
                      type="text"
                      value={platformQuery}
                      onChange={(e) => setPlatformQuery(e.target.value)}
                      placeholder="Search platforms..."
                      aria-label="Search platforms"
                      className="w-full pl-8 pr-3 py-1.5 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                </div>
                <ul
                  role="listbox"
                  aria-label="Platforms"
                  className="max-h-60 overflow-y-auto py-1 divide-y divide-gray-50"
                >
                  {filteredPlatforms.length === 0 ? (
                    <li className="px-3 py-3 text-xs text-gray-500 text-center">
                      No matching platform found
                    </li>
                  ) : (
                    filteredPlatforms.map(([key, style]) => {
                      const isSelected = reviewData.platform === key;
                      return (
                        <li key={key}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => {
                              handleInputChange("platform", key as Platform);
                              setPlatformDropdownOpen(false);
                              setPlatformQuery("");
                            }}
                            className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-sm text-left transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-indigo-50 text-indigo-700 font-semibold"
                                : "text-gray-700 hover:bg-slate-50"
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <span className="shrink-0">
                                {getPlatformIcon(key, 16)}
                              </span>
                              <span className="truncate">{style.name}</span>
                            </span>
                            {isSelected && (
                              <Check size={14} className="text-indigo-600 shrink-0" />
                            )}
                          </button>
                        </li>
                      );
                    })
                  )}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Gender Selection (Segmented Control) */}
        <div className="space-y-2">
          <label className="block text-xs sm:text-sm font-semibold text-gray-700">
            Gender
          </label>
          <div
            role="group"
            aria-label="Gender"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg"
          >
            {[
              { value: "random", label: "Random" },
              { value: "male", label: "Male" },
              { value: "female", label: "Female" },
            ].map((option) => {
              const active = reviewData.gender === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleInputChange("gender", option.value)}
                  className={`py-2 px-2 rounded-md text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-[#6366F1] text-white shadow-sm"
                      : "text-gray-700 hover:text-gray-900 hover:bg-white/60"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Screen Mode For All Platforms */}
        <div className="space-y-2">
          <label className="block text-xs sm:text-sm font-semibold text-gray-700">
            Screen Mode
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                onUpdate({
                  deviceViewMode: "desktop",
                  ...(reviewData.platform === "facebook"
                    ? { facebookViewMode: "desktop" }
                    : {}),
                })
              }
              className={`px-3 py-2 rounded-lg text-xs sm:text-sm border font-medium transition-colors cursor-pointer ${
                (reviewData.deviceViewMode || "desktop") === "desktop"
                  ? "bg-[#6366F1] text-white border-[#6366F1]"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              Desktop
            </button>
            <button
              type="button"
              onClick={() =>
                onUpdate({
                  deviceViewMode: "mobile",
                  ...(reviewData.platform === "facebook"
                    ? { facebookViewMode: "mobile" }
                    : {}),
                })
              }
              className={`px-3 py-2 rounded-lg text-xs sm:text-sm border font-medium transition-colors cursor-pointer ${
                (reviewData.deviceViewMode || "desktop") === "mobile"
                  ? "bg-[#6366F1] text-white border-[#6366F1]"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
              }`}
            >
              Mobile
            </button>
          </div>
        </div>

        {/* Phone Model Selection - Only show when Mobile is selected */}
        {(reviewData.deviceViewMode || "desktop") === "mobile" && (
          <div className="space-y-2">
            <label htmlFor="phoneModel" className="block text-xs sm:text-sm font-semibold text-gray-700">
              Phone Model
            </label>
            <select aria-label="Select option"
              id="phoneModel"
              value={reviewData.phoneModel || "iPhone 15 Pro"}
              onChange={(e) => onUpdate({ phoneModel: e.target.value })}
              className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm sm:text-base"
            >
              {/* Apple Models */}
              <optgroup label="Apple">
                <option value="iPhone 15 Pro">iPhone 15 Pro</option>
                <option value="iPhone 15 Pro Max">iPhone 15 Pro Max</option>
                <option value="iPhone 15">iPhone 15</option>
                <option value="iPhone 14 Pro">iPhone 14 Pro</option>
                <option value="iPhone 14">iPhone 14</option>
                <option value="iPhone 13">iPhone 13</option>
              </optgroup>
              {/* Samsung Models */}
              <optgroup label="Samsung">
                <option value="Samsung Galaxy S24 Ultra">
                  Samsung Galaxy S24 Ultra
                </option>
                <option value="Samsung Galaxy S24">Samsung Galaxy S24</option>
                <option value="Samsung Galaxy S23">Samsung Galaxy S23</option>
                <option value="Samsung Galaxy A55">Samsung Galaxy A55</option>
                <option value="Samsung Galaxy Z Fold 6">
                  Samsung Galaxy Z Fold 6
                </option>
              </optgroup>
              {/* Google Models */}
              <optgroup label="Google">
                <option value="Google Pixel 9 Pro">Google Pixel 9 Pro</option>
                <option value="Google Pixel 9">Google Pixel 9</option>
                <option value="Google Pixel 8">Google Pixel 8</option>
              </optgroup>
              {/* OnePlus Models */}
              <optgroup label="OnePlus">
                <option value="OnePlus 12">OnePlus 12</option>
                <option value="OnePlus 11">OnePlus 11</option>
              </optgroup>
              {/* Xiaomi Models */}
              <optgroup label="Xiaomi">
                <option value="Xiaomi 14 Ultra">Xiaomi 14 Ultra</option>
                <option value="Xiaomi 13">Xiaomi 13</option>
              </optgroup>
              {/* Generic Options */}
              <optgroup label="Generic">
                <option value="Generic Android">Generic Android</option>
                <option value="Generic iOS">Generic iOS</option>
              </optgroup>
            </select>
          </div>
        )}

        {/* Avatar Selection */}
        <div className="space-y-2 sm:col-span-2">
          <label className="block text-xs sm:text-sm font-semibold text-gray-700">
            Avatar
          </label>
          <div className="space-y-3">
            {/* Avatar Type Selection */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleAvatarTypeChange("api")}
                className={`px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  avatarType === "api"
                    ? "bg-[#6366F1] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Generate API
              </button>
              <button
                type="button"
                onClick={() => handleAvatarTypeChange("default")}
                className={`px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  avatarType === "default"
                    ? "bg-[#6366F1] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Default Avatar
              </button>
              <button
                type="button"
                onClick={() => handleAvatarTypeChange("custom")}
                className={`px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  avatarType === "custom"
                    ? "bg-[#6366F1] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Custom
              </button>
            </div>

            {/* Avatar Preview with Skeleton Loading */}
            <div className="flex items-center gap-3">
              {isAvatarLoading ? (
                <div
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-indigo-200 bg-indigo-100 animate-pulse flex items-center justify-center flex-shrink-0"
                  aria-label="Generating avatar"
                >
                  <Loader2 size={16} className="text-indigo-500 animate-spin" />
                </div>
              ) : reviewData.avatar ? (
                <img
                  src={reviewData.avatar}
                  alt="Avatar preview"
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-gray-300 object-cover flex-shrink-0"
                />
              ) : (
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-gray-300 bg-gray-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg text-gray-400">?</span>
                </div>
              )}
              <div className="text-xs sm:text-sm text-gray-600">
                {isAvatarLoading ? "Generating avatar..." : "Current avatar preview"}
              </div>
            </div>

            {/* Custom Avatar Options */}
            {avatarType === "custom" && (
              <div className="space-y-2">
                {/* File Upload */}
                <div className="flex gap-2">
                  <label htmlFor="avatarUpload" className="sr-only">Upload Avatar</label>
                  <input
                    id="avatarUpload"
                    type="file"
                    ref={avatarInputRef}
                    onChange={handleCustomAvatarUpload}
                    accept="image/*"
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => avatarInputRef.current?.click()}
                    className="flex items-center gap-2 px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <Upload size={14} className="sm:w-4 sm:h-4" />
                    Upload Avatar
                  </button>
                </div>

                {/* URL Input */}
                <div className="flex gap-2">
                  <label htmlFor="customAvatarUrl" className="sr-only">Custom Avatar URL</label>
                  <input
                    id="customAvatarUrl"
                    type="text"
                    value={customAvatarUrl}
                    onChange={(e) => setCustomAvatarUrl(e.target.value)}
                    placeholder="Or paste avatar URL"
                    className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  />
                  <button
                    type="button"
                    onClick={handleCustomAvatarUrl}
                    disabled={!customAvatarUrl.trim()}
                    className="px-3 py-1.5 sm:py-2 bg-[#6366F1] text-white rounded-lg text-xs sm:text-sm hover:bg-[#4F46E5] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Set
                  </button>
                </div>
              </div>
            )}

            {/* Generate New API Avatar Button */}
            {avatarType === "api" && (
              <button
                type="button"
                disabled={isAvatarLoading}
                onClick={() => generateRandomForField("avatar")}
                className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm text-gray-700 hover:bg-gray-50 hover:border-indigo-300 transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                {isAvatarLoading ? (
                  <Loader2 size={14} className="sm:w-4 sm:h-4 animate-spin text-indigo-600" />
                ) : (
                  <User size={14} className="sm:w-4 sm:h-4" />
                )}
                {isAvatarLoading ? "Generating..." : "Generate New Avatar"}
              </button>
            )}
          </div>
        </div>

        {/* Facebook Screen Mode */}
        {reviewData.platform === "facebook" && (
          <div className="space-y-2 sm:col-span-2">
            <label className="block text-xs sm:text-sm font-semibold text-gray-700">
              Facebook Content Type
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleInputChange("facebookContentType", "post")}
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm border font-medium transition-colors cursor-pointer ${
                  (reviewData.facebookContentType || "post") === "post"
                    ? "bg-[#6366F1] text-white border-[#6366F1]"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Post
              </button>
              <button
                type="button"
                onClick={() =>
                  handleInputChange("facebookContentType", "review")
                }
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm border font-medium transition-colors cursor-pointer ${
                  (reviewData.facebookContentType || "post") === "review"
                    ? "bg-[#6366F1] text-white border-[#6366F1]"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Comment
              </button>
            </div>
          </div>
        )}

        {/* Instagram Content Type */}
        {reviewData.platform === "instagram" && (
          <div className="space-y-2 sm:col-span-2">
            <label className="block text-xs sm:text-sm font-semibold text-gray-700">
              Instagram Content Type
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleInputChange("instagramContentType", "post")}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm border font-semibold transition-all ${
                  (reviewData.instagramContentType || "post") === "post"
                    ? "bg-gradient-to-r from-[#f9ce0f] via-[#e1306c] to-[#833ab4] text-white border-transparent shadow-sm"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Post
              </button>
              <button
                type="button"
                onClick={() =>
                  handleInputChange("instagramContentType", "comment")
                }
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm border font-semibold transition-all ${
                  (reviewData.instagramContentType || "post") === "comment"
                    ? "bg-gradient-to-r from-[#f9ce0f] via-[#e1306c] to-[#833ab4] text-white border-transparent shadow-sm"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Comment
              </button>
            </div>
          </div>
        )}

        {/* Google Content Type */}
        {(reviewData.platform === "google" || reviewData.platform === "google-au") && (
          <div className="space-y-2 sm:col-span-2">
            <label className="block text-xs sm:text-sm font-semibold text-gray-700">
              Google View Mode
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleInputChange("googleContentType", "single")}
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm border font-medium transition-colors cursor-pointer ${
                  (reviewData.googleContentType || "single") === "single"
                    ? "bg-[#6366F1] text-white border-[#6366F1]"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Single Review
              </button>
              <button
                type="button"
                onClick={() =>
                  handleInputChange("googleContentType", "summary")
                }
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm border font-medium transition-colors cursor-pointer ${
                  (reviewData.googleContentType || "single") === "summary"
                    ? "bg-[#6366F1] text-white border-[#6366F1]"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Summary Badge
              </button>
            </div>
          </div>
        )}

        {/* App Store Template */}
        {reviewData.platform === "appstore" && (
          <div className="space-y-2 sm:col-span-2">
            <label className="block text-xs sm:text-sm font-semibold text-gray-700">
              App Store Template
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  handleInputChange("appstoreTemplate", "editorial")
                }
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm border font-medium transition-colors cursor-pointer ${
                  (reviewData.appstoreTemplate || "editorial") === "editorial"
                    ? "bg-[#6366F1] text-white border-[#6366F1]"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Editorial
              </button>
              <button
                type="button"
                onClick={() => handleInputChange("appstoreTemplate", "classic")}
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm border font-medium transition-colors cursor-pointer ${
                  (reviewData.appstoreTemplate || "editorial") === "classic"
                    ? "bg-[#6366F1] text-white border-[#6366F1]"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                Classic
              </button>
            </div>
          </div>
        )}

        {/* Name Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="name" className="block text-xs sm:text-sm font-semibold text-gray-700">
              Name
            </label>
            <button
              onClick={() => generateRandomForField("name")}
              className="p-1 text-gray-500 hover:text-indigo-600 transition-colors cursor-pointer"
              title="Generate random name"
              aria-label="Generate random name"
            >
              <User size={14} className="sm:w-4 sm:h-4" />
            </button>
          </div>
          <input
            id="name"
            type="text"
            value={reviewData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm sm:text-base"
            placeholder="Enter reviewer name"
          />
        </div>

        {/* Username Input */}
        <div className="space-y-2">
          <label htmlFor="username" className="block text-xs sm:text-sm font-semibold text-gray-700">
            Username
          </label>
          <input
            id="username"
            type="text"
            value={reviewData.username}
            onChange={(e) => handleInputChange("username", e.target.value)}
            className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm sm:text-base"
            placeholder="Enter username"
          />
        </div>

        {/* Rating (if platform supports it) */}
        {platformStyles[reviewData.platform].hasRating && (
          <div className="space-y-2 sm:col-span-2">
            <label className="block text-xs sm:text-sm font-semibold text-gray-700">
              Rating
            </label>
            <div className="flex items-center gap-1 sm:gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleInputChange("rating", star)}
                  aria-label={`Rate ${star} stars`}
                  className={`p-1 transition-colors ${
                    star <= reviewData.rating
                      ? "text-yellow-400 hover:text-yellow-500"
                      : "text-gray-300 hover:text-yellow-300"
                  }`}
                >
                  <Star
                    size={20}
                    className="sm:w-6 sm:h-6"
                    fill={star <= reviewData.rating ? "currentColor" : "none"}
                  />
                </button>
              ))}
              <span className="ml-2 text-xs sm:text-sm text-gray-600">
                {reviewData.rating}/5
              </span>
            </div>
          </div>
        )}

        {/* Date Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="date" className="block text-xs sm:text-sm font-semibold text-gray-700">
              Date
            </label>
            <button
              onClick={() => generateRandomForField("date")}
              className="p-1 text-gray-500 hover:text-indigo-600 transition-colors cursor-pointer"
              title="Generate random date"
              aria-label="Generate random date"
            >
              <Calendar size={14} className="sm:w-4 sm:h-4" />
            </button>
          </div>
          <input
            id="date"
            type="date"
            value={reviewData.date.toISOString().split("T")[0]}
            onChange={(e) =>
              handleInputChange("date", new Date(e.target.value))
            }
            className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm sm:text-base"
          />
        </div>
      </div>

      {/* Steam Specific Settings */}
      {reviewData.platform === "steam" && (
        <div className="space-y-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
          <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            Steam Specific Settings
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="steamIsEarlyAccess"
                checked={reviewData.steamIsEarlyAccess || false}
                onChange={(e) =>
                  handleInputChange("steamIsEarlyAccess", e.target.checked)
                }
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label
                htmlFor="steamIsEarlyAccess"
                className="text-xs sm:text-sm font-semibold text-gray-700"
              >
                Early Access Review
              </label>
            </div>
            <div className="space-y-2">
              <label htmlFor="steamPlaytimeTotal" className="block text-xs sm:text-sm font-semibold text-gray-700">
                Playtime Total
              </label>
              <input
                id="steamPlaytimeTotal"
                type="text"
                value={reviewData.steamPlaytimeTotal || ""}
                onChange={(e) =>
                  handleInputChange("steamPlaytimeTotal", e.target.value)
                }
                className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                placeholder="e.g. 47.3 hrs"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="steamPlaytimeAtReview" className="block text-xs sm:text-sm font-semibold text-gray-700">
                Playtime at Review
              </label>
              <input
                id="steamPlaytimeAtReview"
                type="text"
                value={reviewData.steamPlaytimeAtReview || ""}
                onChange={(e) =>
                  handleInputChange("steamPlaytimeAtReview", e.target.value)
                }
                className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                placeholder="e.g. 14.1 hrs"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="steamHelpfulCount" className="block text-xs sm:text-sm font-semibold text-gray-700">
                Helpful Count
              </label>
              <input
                id="steamHelpfulCount"
                type="number"
                value={reviewData.steamHelpfulCount || 0}
                onChange={(e) =>
                  handleInputChange(
                    "steamHelpfulCount",
                    parseInt(e.target.value) || 0,
                  )
                }
                className="w-full p-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="steamFunnyCount" className="block text-xs sm:text-sm font-semibold text-gray-700">
                Funny Count
              </label>
              <input
                id="steamFunnyCount"
                type="number"
                value={reviewData.steamFunnyCount || 0}
                onChange={(e) =>
                  handleInputChange(
                    "steamFunnyCount",
                    parseInt(e.target.value) || 0,
                  )
                }
                className="w-full p-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="steamAwardCount" className="block text-xs sm:text-sm font-semibold text-gray-700">
                Awards Count
              </label>
              <input
                id="steamAwardCount"
                type="number"
                value={reviewData.steamAwardCount || 0}
                onChange={(e) =>
                  handleInputChange(
                    "steamAwardCount",
                    parseInt(e.target.value) || 0,
                  )
                }
                className="w-full p-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label htmlFor="steamPcSpecs" className="block text-xs sm:text-sm font-semibold text-gray-700">
                PC Specs (Optional)
              </label>
              <textarea
                id="steamPcSpecs"
                value={reviewData.steamPcSpecs || ""}
                onChange={(e) =>
                  handleInputChange("steamPcSpecs", e.target.value)
                }
                className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                placeholder={"Windows 11\nAMD Ryzen 5..."}
                rows={3}
              />
            </div>
          </div>
        </div>
      )}

      {/* Clutch Specific Settings */}
      {reviewData.platform === "clutch" && (
        <div className="space-y-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
          <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full"></span>
            Clutch Specific Settings
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="clutchVerified"
                checked={reviewData.verified || false}
                onChange={(e) =>
                  handleInputChange("verified", e.target.checked)
                }
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <label
                htmlFor="clutchVerified"
                className="text-xs sm:text-sm font-semibold text-gray-700"
              >
                Simulated Verified Badge (Prototype)
              </label>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="clutchMinProjectSize" className="block text-xs sm:text-sm font-semibold text-gray-700">
                Min. Project Size
              </label>
              <input
                id="clutchMinProjectSize"
                type="text"
                value={reviewData.clutchMinProjectSize || ""}
                onChange={(e) =>
                  handleInputChange("clutchMinProjectSize", e.target.value)
                }
                className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                placeholder="e.g. $25,000+"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="clutchAvgHourlyRate" className="block text-xs sm:text-sm font-semibold text-gray-700">
                Avg. Hourly Rate
              </label>
              <input
                id="clutchAvgHourlyRate"
                type="text"
                value={reviewData.clutchAvgHourlyRate || ""}
                onChange={(e) =>
                  handleInputChange("clutchAvgHourlyRate", e.target.value)
                }
                className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                placeholder="e.g. $50 - $99 / hr"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="clutchEmployees" className="block text-xs sm:text-sm font-semibold text-gray-700">
                Employee Count
              </label>
              <input
                id="clutchEmployees"
                type="text"
                value={reviewData.clutchEmployees || ""}
                onChange={(e) =>
                  handleInputChange("clutchEmployees", e.target.value)
                }
                className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                placeholder="e.g. 250 - 999"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="clutchReviewCount" className="block text-xs sm:text-sm font-semibold text-gray-700">
                Reviews Count Link
              </label>
              <input
                id="clutchReviewCount"
                type="number"
                value={reviewData.clutchReviewCount || 0}
                onChange={(e) =>
                  handleInputChange("clutchReviewCount", parseInt(e.target.value) || 0)
                }
                className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                placeholder="e.g. 33"
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <label htmlFor="clutchServicesProvided" className="block text-xs sm:text-sm font-semibold text-gray-700">
                Services Provided (Legend)
              </label>
              <input
                id="clutchServicesProvided"
                type="text"
                value={reviewData.clutchServicesProvided || ""}
                onChange={(e) =>
                  handleInputChange("clutchServicesProvided", e.target.value)
                }
                className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                placeholder="e.g. 20% Mobile App Dev, 10% AI Agents, 10% AI Consulting, +6 services"
              />
            </div>

            {/* Bottom tag fields */}
            <div className="space-y-2 sm:col-span-2">
              <label className="block text-xs sm:text-sm font-bold text-gray-800">
                Bottom Badges / Tags (4 items)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[0, 1, 2, 3].map((idx) => (
                  <input
                    key={idx}
                    type="text"
                    value={(reviewData.clutchBottomTags || [])[idx] || ""}
                    onChange={(e) => {
                      const tags = [...(reviewData.clutchBottomTags || ["", "", "", ""])];
                      tags[idx] = e.target.value;
                      handleInputChange("clutchBottomTags", tags);
                    }}
                    className="w-full p-2 border border-gray-300 rounded-lg text-xs"
                    placeholder={`Tag ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Title Input */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="title" className="block text-xs sm:text-sm font-semibold text-gray-700">
            Title
          </label>
          <button
            type="button"
            onClick={() => generateRandomForField("title")}
            className="p-1 text-gray-500 hover:text-indigo-600 transition-colors cursor-pointer"
            title="Generate random title"
            aria-label="Generate random title"
          >
            <MessageSquare size={14} className="sm:w-4 sm:h-4" />
          </button>
        </div>
        <input
          id="title"
          type="text"
          value={reviewData.title}
          onChange={(e) => handleInputChange("title", e.target.value)}
          className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm sm:text-base"
          placeholder="Enter review title"
          maxLength={100}
        />
        <div className="text-xs text-gray-500 text-right">
          {reviewData.title.length}/100
        </div>
      </div>

      {/* Content Input */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="content" className="block text-xs sm:text-sm font-semibold text-gray-700">
            {contentLabel}
          </label>
          <button
            type="button"
            onClick={() => generateRandomForField("content")}
            className="p-1 text-gray-500 hover:text-indigo-600 transition-colors cursor-pointer"
            title="Generate random content"
            aria-label="Generate random content"
          >
            <MessageSquare size={14} className="sm:w-4 sm:h-4" />
          </button>
        </div>
        <textarea
          id="content"
          value={reviewData.content}
          onChange={(e) => handleInputChange("content", e.target.value)}
          className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none text-sm sm:text-base"
          rows={4}
          placeholder={contentPlaceholder}
          maxLength={platformStyles[reviewData.platform].maxLength}
        />
        <div className="text-xs text-gray-500 text-right">
          {reviewData.content.length}/
          {platformStyles[reviewData.platform].maxLength}
        </div>
      </div>

      {/* Image Upload Section */}
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center gap-2">
          <ImageIcon size={16} className="text-indigo-600 sm:w-5 sm:h-5" />
          <label className="block text-xs sm:text-sm font-semibold text-gray-700">
            Review Images (Optional)
          </label>
        </div>

        {/* Upload Controls: Drag & Drop + URL */}
        <div className="flex flex-col gap-2.5 sm:gap-3">
          <label htmlFor="imageUpload" className="sr-only">Upload Images</label>
          <input
            id="imageUpload"
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            multiple
            accept="image/*"
            className="hidden"
          />
          <div
            role="button"
            tabIndex={0}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDraggingImages(true);
            }}
            onDragLeave={() => setIsDraggingImages(false)}
            onDrop={handleImageDrop}
            className={`flex flex-col sm:flex-row items-center justify-center gap-2 px-4 py-3.5 rounded-xl border-2 border-dashed text-center transition-colors cursor-pointer ${
              isDraggingImages
                ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                : "border-gray-300 bg-slate-50/70 text-gray-600 hover:border-indigo-400 hover:bg-indigo-50/40"
            }`}
          >
            <Upload size={16} className="text-indigo-600 shrink-0" />
            <span className="text-xs sm:text-sm font-medium">
              Drag &amp; drop images here, or{" "}
              <span className="text-indigo-600 font-semibold underline">
                browse files
              </span>
            </span>
          </div>

          {/* URL Input */}
          <div className="flex gap-2">
            <label htmlFor="imageUrl" className="sr-only">Image URL</label>
            <input
              id="imageUrl"
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Or paste image URL"
              className="flex-1 px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg text-xs sm:text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
            <button
              type="button"
              onClick={handleUrlAdd}
              disabled={!imageUrl.trim()}
              className="px-3.5 sm:px-4 py-1.5 sm:py-2 bg-[#6366F1] text-white font-medium rounded-lg text-xs sm:text-sm hover:bg-[#4F46E5] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed cursor-pointer"
            >
              Add
            </button>
          </div>
        </div>

        {/* Display Uploaded Images */}
        {reviewData.images && reviewData.images.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs text-gray-500">
              {reviewData.images.length} image(s) added
            </p>
            <div className="flex flex-wrap gap-2">
              {reviewData.images.map((image, index) => (
                <div key={`${image}-${index}`} className="relative group">
                  <img
                    src={image}
                    alt={`Review ${index + 1}`}
                    className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-lg border border-gray-300 shadow-sm"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    aria-label="Remove image"
                    className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-4 h-4 sm:w-5 sm:h-5 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <X size={10} className="sm:w-3 sm:h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Engagement Metrics (if platform supports it) */}
      {platformStyles[reviewData.platform].hasEngagement && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <div className="space-y-2">
            <label htmlFor="likes" className="block text-xs sm:text-sm font-semibold text-gray-700">
              Likes
            </label>
            <input
              id="likes"
              type="number"
              value={reviewData.likes}
              onChange={(e) =>
                handleInputChange("likes", parseInt(e.target.value) || 0)
              }
              className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm sm:text-base"
              min="0"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="replies" className="block text-xs sm:text-sm font-semibold text-gray-700">
              Replies
            </label>
            <input
              id="replies"
              type="number"
              value={reviewData.replies}
              onChange={(e) =>
                handleInputChange("replies", parseInt(e.target.value) || 0)
              }
              className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm sm:text-base"
              min="0"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="shares" className="block text-xs sm:text-sm font-semibold text-gray-700">
              Shares
            </label>
            <input
              id="shares"
              type="number"
              value={reviewData.shares}
              onChange={(e) =>
                handleInputChange("shares", parseInt(e.target.value) || 0)
              }
              className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm sm:text-base"
              min="0"
            />
          </div>
        </div>
      )}
    </div>
  );
};
