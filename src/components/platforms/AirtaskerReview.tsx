import { ReviewData } from "@/types/review";
import { formatDistanceToNowStrict } from "date-fns";
import { Star, BadgeCheck } from "lucide-react";

export const AirtaskerReview = ({ data }: { data: ReviewData }) => {
  const safeRating = Math.max(1, Math.min(5, Math.round(data.rating || 5)));
  const timeAgo = (() => {
    try {
      return formatDistanceToNowStrict(data.date, { addSuffix: true }).replace("about ", "");
    } catch {
      return "3 days ago";
    }
  })();

  return (
    <div className="bg-white border border-sky-200 rounded-xl p-4 sm:p-5 w-full max-w-2xl mx-auto text-slate-900 shadow-sm">
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-3 min-w-0">
          {data.avatar ? (
            <img src={data.avatar} alt={data.name} className="w-10 h-10 rounded-full object-cover border border-sky-200 shrink-0" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-sky-100 text-[#008FB4] font-bold flex items-center justify-center shrink-0">
              {(data.name || "A").charAt(0).toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <div className="font-bold text-sm text-slate-900 flex items-center gap-1.5 truncate">
              <span className="truncate">{data.name}</span>
              <BadgeCheck size={15} className="text-[#008FB4] shrink-0" />
            </div>
            <div className="text-xs text-slate-500">Task Poster · {timeAgo}</div>
          </div>
        </div>

        <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-[#008FB4]/10 text-[#008FB4]">
          100% Completion Rate
        </span>
      </div>

      <div className="mt-3 flex items-center gap-1.5">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star
            key={s}
            size={15}
            className={s <= safeRating ? "text-amber-400 fill-amber-400" : "text-slate-200 fill-slate-200"}
          />
        ))}
        <span className="text-xs font-bold text-slate-700 ml-1">{safeRating}.0 stars</span>
      </div>

      {data.title && (
        <div className="mt-2 inline-block px-2.5 py-0.5 rounded-md bg-slate-100 text-xs font-semibold text-slate-700">
          Task: {data.title}
        </div>
      )}
      <p className="mt-2 text-sm text-slate-700 leading-relaxed break-words">{data.content}</p>
    </div>
  );
};
