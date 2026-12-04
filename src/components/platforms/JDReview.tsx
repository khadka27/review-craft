import { ReviewData } from "@/types/review";
import { formatDistanceToNowStrict } from "date-fns";
import { Star, ThumbsUp, Crown } from "lucide-react";

export const JDReview = ({ data }: { data: ReviewData }) => {
  const safeRating = Math.max(1, Math.min(5, Math.round(data.rating || 5)));
  const timeAgo = (() => {
    try {
      return formatDistanceToNowStrict(data.date, { addSuffix: true }).replace("about ", "");
    } catch {
      return "5 days ago";
    }
  })();

  return (
    <div className="bg-white border border-red-200 rounded-xl p-4 sm:p-5 w-full max-w-2xl mx-auto text-slate-900 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2.5 min-w-0">
          {data.avatar ? (
            <img src={data.avatar} alt={data.name} className="w-9 h-9 rounded-full object-cover border border-red-200 shrink-0" />
          ) : (
            <div className="w-9 h-9 rounded-full bg-red-100 text-[#E1251B] font-bold flex items-center justify-center shrink-0">
              {(data.name || "J").charAt(0).toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <div className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
              <span className="truncate">{data.name}</span>
              <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-amber-950 text-amber-300 shrink-0">
                <Crown size={10} /> PLUS
              </span>
            </div>
            <div className="text-xs text-slate-500">京东 · JD.com Verified Order · {timeAgo}</div>
          </div>
        </div>
        <span className="text-[11px] font-bold text-[#E1251B] bg-red-50 px-2.5 py-0.5 rounded-full border border-red-200">
          JD Express Verified
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star
              key={s}
              size={14}
              className={s <= safeRating ? "text-[#E1251B] fill-[#E1251B]" : "text-slate-200 fill-slate-200"}
            />
          ))}
        </div>
        <span className="text-xs text-slate-500">
          {data.productVariation || "Model: Pro 256GB · Official Flagship"}
        </span>
      </div>

      {data.title && <h3 className="mt-2.5 text-sm font-bold text-slate-950">{data.title}</h3>}
      <p className="mt-1.5 text-sm text-slate-800 leading-relaxed break-words">{data.content}</p>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span>Authentic Flagship Store</span>
        <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
          <ThumbsUp size={12} /> Helpful ({Math.max(1, data.likes || 7)})
        </span>
      </div>
    </div>
  );
};
