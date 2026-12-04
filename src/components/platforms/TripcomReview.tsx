import { ReviewData } from "@/types/review";
import { formatDistanceToNowStrict } from "date-fns";
import { CheckCircle2, ThumbsUp, Plane } from "lucide-react";

export const TripcomReview = ({ data }: { data: ReviewData }) => {
  const safeRating = Math.max(1, Math.min(5, Math.round(data.rating || 5)));
  const scoreBadge = safeRating === 5 ? "5.0 / 5" : `${safeRating}.0 / 5`;
  const scoreText = safeRating >= 5 ? "Outstanding" : safeRating >= 4 ? "Very Good" : "Good";
  const timeAgo = (() => {
    try {
      return formatDistanceToNowStrict(data.date, { addSuffix: true }).replace("about ", "");
    } catch {
      return "1 week ago";
    }
  })();

  return (
    <div className="bg-white border border-blue-200 rounded-xl overflow-hidden w-full max-w-2xl mx-auto text-slate-900 shadow-sm">
      <div className="bg-[#0F294D] px-4 py-2.5 flex items-center justify-between text-white">
        <span className="text-xs sm:text-sm font-extrabold flex items-center gap-1.5">
          <Plane size={14} className="text-[#FFB400]" />
          Trip<span className="text-[#287DFA]">.com</span> Traveller Review
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300">
          <CheckCircle2 size={12} /> Verified Stay
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {data.avatar ? (
              <img src={data.avatar} alt={data.name} className="w-10 h-10 rounded-full object-cover border border-blue-200 shrink-0" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-blue-100 text-[#287DFA] font-bold flex items-center justify-center shrink-0">
                {(data.name || "T").charAt(0).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <div className="font-bold text-sm text-slate-900 truncate">{data.name}</div>
              <div className="text-xs text-slate-500">Solo / Business Traveller · {timeAgo}</div>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-lg bg-[#287DFA] text-white px-3 py-1.5 shrink-0">
            <span className="text-sm font-black">{scoreBadge}</span>
            <span className="text-xs font-semibold opacity-95">{scoreText}</span>
          </div>
        </div>

        {data.title && <h3 className="mt-3 text-sm sm:text-base font-bold text-[#0F294D]">{data.title}</h3>}
        <p className="mt-1.5 text-sm text-slate-700 leading-relaxed break-words">{data.content}</p>

        {data.images && data.images.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {data.images.slice(0, 3).map((img, idx) => (
              <img key={`${img}-${idx}`} src={img} alt="Trip review" className="w-24 h-20 rounded-lg object-cover border border-slate-200" />
            ))}
          </div>
        )}

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Cleanliness {safeRating}.0 · Location {safeRating}.0 · Service {safeRating}.0</span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#287DFA]">
            <ThumbsUp size={12} /> Useful ({Math.max(1, data.likes || 5)})
          </span>
        </div>
      </div>
    </div>
  );
};
