import { ReviewData } from "@/types/review";
import { formatDistanceToNowStrict } from "date-fns";
import { Star, CheckCircle2 } from "lucide-react";

export const OneflareReview = ({ data }: { data: ReviewData }) => {
  const safeRating = Math.max(1, Math.min(5, Math.round(data.rating || 5)));
  const timeAgo = (() => {
    try {
      return formatDistanceToNowStrict(data.date, { addSuffix: true }).replace("about ", "");
    } catch {
      return "1 week ago";
    }
  })();

  return (
    <div className="bg-white border border-emerald-200 rounded-xl p-4 sm:p-5 w-full max-w-2xl mx-auto text-slate-900 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-3 min-w-0">
          {data.avatar ? (
            <img src={data.avatar} alt={data.name} className="w-10 h-10 rounded-full object-cover border border-emerald-200 shrink-0" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center shrink-0">
              {(data.name || "O").charAt(0).toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <div className="font-bold text-sm text-slate-900 truncate">{data.name}</div>
            <div className="text-xs text-slate-500">Hired via Oneflare · {timeAgo}</div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle2 size={12} /> Verified Quote Review
        </span>
      </div>

      <div className="mt-3 flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star
            key={s}
            size={15}
            className={s <= safeRating ? "text-emerald-500 fill-emerald-500" : "text-slate-200 fill-slate-200"}
          />
        ))}
        <span className="text-xs font-bold text-slate-700 ml-1.5">{safeRating}.0 / 5</span>
      </div>

      {data.title && <h3 className="mt-2 text-sm font-bold text-slate-900">{data.title}</h3>}
      <p className="mt-1.5 text-sm text-slate-700 leading-relaxed break-words">{data.content}</p>
    </div>
  );
};
