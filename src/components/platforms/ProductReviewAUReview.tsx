import { ReviewData } from "@/types/review";
import { formatDistanceToNowStrict } from "date-fns";
import { Star, ThumbsUp, CheckCircle2 } from "lucide-react";

export const ProductReviewAUReview = ({ data }: { data: ReviewData }) => {
  const safeRating = Math.max(1, Math.min(5, Math.round(data.rating || 5)));
  const timeAgo = (() => {
    try {
      return formatDistanceToNowStrict(data.date, { addSuffix: true }).replace("about ", "");
    } catch {
      return "2 weeks ago";
    }
  })();

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 w-full max-w-2xl mx-auto text-gray-900 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
        <div className="flex items-center gap-2.5 min-w-0">
          {data.avatar ? (
            <img src={data.avatar} alt={data.name} className="w-10 h-10 rounded-full object-cover border border-gray-200 shrink-0" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-orange-100 text-[#FF4F00] font-bold flex items-center justify-center shrink-0">
              {(data.name || "A").charAt(0).toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <div className="font-bold text-sm text-gray-900 truncate">{data.name}</div>
            <div className="text-xs text-gray-500 truncate">
              {data.location?.city ? `${data.location.city}, AU` : "Sydney, NSW"} · {timeAgo}
            </div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-orange-50 text-[#FF4F00] border border-orange-200">
          <CheckCircle2 size={12} /> Verified Purchaser · AU
        </span>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star
              key={s}
              size={15}
              className={s <= safeRating ? "text-[#FF4F00] fill-[#FF4F00]" : "text-gray-200 fill-gray-200"}
            />
          ))}
        </div>
        <span className="text-xs font-bold text-gray-800">{safeRating}.0 / 5</span>
        <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
          {safeRating >= 4 ? "Recommends product" : "Mixed feedback"}
        </span>
      </div>

      {data.title && (
        <h3 className="mt-2.5 text-sm sm:text-base font-bold text-gray-950">{data.title}</h3>
      )}
      <p className="mt-1.5 text-sm text-gray-700 leading-relaxed break-words">{data.content}</p>

      {data.images && data.images.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {data.images.slice(0, 3).map((img, idx) => (
            <img key={`${img}-${idx}`} src={img} alt="Product review" className="w-24 h-20 rounded-lg object-cover border border-gray-200" />
          ))}
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
        <span className="font-semibold text-[#FF4F00]">ProductReview.com.au Style</span>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-gray-200 bg-gray-50 font-medium text-gray-700">
          <ThumbsUp size={13} /> Helpful ({Math.max(1, data.likes || 4)})
        </span>
      </div>
    </div>
  );
};
