import { ReviewData } from "@/types/review";
import { formatDistanceToNowStrict } from "date-fns";
import { Star, ShieldCheck, MapPin } from "lucide-react";

export const HipagesReview = ({ data }: { data: ReviewData }) => {
  const safeRating = Math.max(1, Math.min(5, Math.round(data.rating || 5)));
  const timeAgo = (() => {
    try {
      return formatDistanceToNowStrict(data.date, { addSuffix: true }).replace("about ", "");
    } catch {
      return "1 week ago";
    }
  })();

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden w-full max-w-2xl mx-auto text-slate-900 shadow-sm">
      <div className="bg-[#1B2A4A] px-4 py-2.5 flex items-center justify-between text-white">
        <span className="text-xs sm:text-sm font-extrabold tracking-tight">
          <span className="text-[#FF5A5F]">hi</span>pages · Tradie Job Review
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
          <ShieldCheck size={12} /> Verified Hire
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {data.avatar ? (
              <img src={data.avatar} alt={data.name} className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-slate-100 text-[#1B2A4A] font-bold flex items-center justify-center shrink-0">
                {(data.name || "H").charAt(0).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <div className="font-bold text-sm text-slate-900 truncate">{data.name}</div>
              <div className="text-xs text-slate-500 flex items-center gap-1.5 flex-wrap">
                <span className="inline-flex items-center gap-0.5">
                  <MapPin size={11} /> {data.location?.city || "Surry Hills, NSW"}
                </span>
                <span>·</span>
                <span>{timeAgo}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                size={13}
                className={s <= safeRating ? "text-amber-500 fill-amber-500" : "text-slate-200 fill-slate-200"}
              />
            ))}
          </div>
        </div>

        {data.title && (
          <div className="mt-3 text-sm font-bold text-slate-900">{data.title}</div>
        )}
        <p className="mt-1.5 text-sm text-slate-700 leading-relaxed break-words">{data.content}</p>

        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold">
            Category: Home Trade &amp; Services
          </span>
          <span>Australian Tradie Feedback Mockup</span>
        </div>
      </div>
    </div>
  );
};
