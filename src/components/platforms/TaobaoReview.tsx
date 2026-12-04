import { ReviewData } from "@/types/review";
import { formatDistanceToNowStrict } from "date-fns";
import { Star, ThumbsUp, ShieldCheck } from "lucide-react";

export const TaobaoReview = ({ data }: { data: ReviewData }) => {
  const safeRating = Math.max(1, Math.min(5, Math.round(data.rating || 5)));
  const timeAgo = (() => {
    try {
      return formatDistanceToNowStrict(data.date, { addSuffix: true }).replace("about ", "");
    } catch {
      return "4 days ago";
    }
  })();

  return (
    <div className="bg-white border border-orange-200 rounded-xl p-4 sm:p-5 w-full max-w-2xl mx-auto text-slate-900 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-orange-100">
        <div className="flex items-center gap-2.5 min-w-0">
          {data.avatar ? (
            <img src={data.avatar} alt={data.name} className="w-9 h-9 rounded-full object-cover border border-orange-200 shrink-0" />
          ) : (
            <div className="w-9 h-9 rounded-full bg-orange-100 text-[#FF5000] font-bold flex items-center justify-center shrink-0">
              {(data.name || "T").charAt(0).toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <div className="font-bold text-sm text-slate-900 truncate">{data.name}</div>
            <div className="text-xs text-slate-500">淘宝 · Taobao Buyer · {timeAgo}</div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-50 text-[#FF5000] border border-orange-200">
          <ShieldCheck size={12} /> Verified Buyer
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star
              key={s}
              size={14}
              className={s <= safeRating ? "text-[#FF5000] fill-[#FF5000]" : "text-slate-200 fill-slate-200"}
            />
          ))}
        </div>
        <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
          {data.productVariation || "Spec: Matte Black · Standard Edition"}
        </span>
      </div>

      {data.title && <h3 className="mt-2.5 text-sm font-bold text-slate-950">{data.title}</h3>}
      <p className="mt-1.5 text-sm text-slate-800 leading-relaxed break-words">{data.content}</p>

      {data.images && data.images.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {data.images.slice(0, 3).map((img, idx) => (
            <img key={`${img}-${idx}`} src={img} alt="Buyer photo" className="w-20 h-20 rounded-lg object-cover border border-slate-200" />
          ))}
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span>Buyer Protection Active</span>
        <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
          <ThumbsUp size={12} /> Useful ({Math.max(1, data.likes || 9)})
        </span>
      </div>
    </div>
  );
};
