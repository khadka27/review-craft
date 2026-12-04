import { ReviewData } from "@/types/review";
import { formatDistanceToNowStrict } from "date-fns";
import { Star, ThumbsUp, MessageSquare } from "lucide-react";

export const WordOfMouthReview = ({ data }: { data: ReviewData }) => {
  const safeRating = Math.max(1, Math.min(5, Math.round(data.rating || 5)));
  const timeAgo = (() => {
    try {
      return formatDistanceToNowStrict(data.date, { addSuffix: true }).replace("about ", "");
    } catch {
      return "2 weeks ago";
    }
  })();

  return (
    <div className="bg-white border border-orange-200 rounded-xl overflow-hidden w-full max-w-2xl mx-auto text-slate-900 shadow-sm">
      <div className="bg-[#E65100] px-4 py-2 text-white flex items-center justify-between">
        <span className="text-xs font-extrabold tracking-wide flex items-center gap-1.5">
          <MessageSquare size={13} /> Word of Mouth Australia
        </span>
        <span className="text-[11px] font-semibold bg-white/15 px-2 py-0.5 rounded">
          Local Directory
        </span>
      </div>
      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {data.avatar ? (
              <img src={data.avatar} alt={data.name} className="w-10 h-10 rounded-full object-cover border border-orange-200 shrink-0" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-orange-100 text-[#E65100] font-bold flex items-center justify-center shrink-0">
                {(data.name || "W").charAt(0).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <div className="font-bold text-sm text-slate-900 truncate">{data.name}</div>
              <div className="text-xs text-slate-500">
                {data.location?.city || "Brisbane, QLD"} · {timeAgo}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-0.5 shrink-0">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                size={14}
                className={s <= safeRating ? "text-[#E65100] fill-[#E65100]" : "text-slate-200 fill-slate-200"}
              />
            ))}
          </div>
        </div>

        {data.title && <h3 className="mt-3 text-sm font-bold text-slate-950">{data.title}</h3>}
        <p className="mt-1.5 text-sm text-slate-700 leading-relaxed break-words">{data.content}</p>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Verified Customer Experience</span>
          <span className="inline-flex items-center gap-1 text-slate-700 font-semibold">
            <ThumbsUp size={12} /> {Math.max(1, data.likes || 3)} helpful
          </span>
        </div>
      </div>
    </div>
  );
};
