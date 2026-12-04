import { ReviewData } from "@/types/review";
import { formatDistanceToNowStrict } from "date-fns";
import { Star, Heart, MessageCircle } from "lucide-react";

export const DianpingReview = ({ data }: { data: ReviewData }) => {
  const safeRating = Math.max(1, Math.min(5, Math.round(data.rating || 5)));
  const subScore = safeRating === 5 ? "5.0" : `${safeRating}.0`;
  const timeAgo = (() => {
    try {
      return formatDistanceToNowStrict(data.date, { addSuffix: true }).replace("about ", "");
    } catch {
      return "3 days ago";
    }
  })();

  return (
    <div className="bg-white border border-orange-200 rounded-xl p-4 sm:p-5 w-full max-w-2xl mx-auto text-slate-900 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {data.avatar ? (
            <img src={data.avatar} alt={data.name} className="w-10 h-10 rounded-full object-cover border border-orange-200 shrink-0" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-orange-100 text-[#FF6633] font-bold flex items-center justify-center shrink-0">
              {(data.name || "D").charAt(0).toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <div className="font-bold text-sm text-slate-900 flex items-center gap-1.5 flex-wrap">
              <span className="truncate">{data.name}</span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                VIP Lv.5
              </span>
            </div>
            <div className="text-xs text-slate-500">大众点评 · Dianping · {timeAgo}</div>
          </div>
        </div>
        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-[#FF6633] border border-orange-200 shrink-0">
          Avg ¥148 / person
        </span>
      </div>

      {/* Stars & Taste/Environment/Service Sub-scores */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star
              key={s}
              size={14}
              className={s <= safeRating ? "text-[#FF6633] fill-[#FF6633]" : "text-slate-200 fill-slate-200"}
            />
          ))}
        </div>
        <span className="text-[11px] text-slate-600 bg-orange-50/70 px-2 py-0.5 rounded">
          Taste {subScore} · Ambience {subScore} · Service {subScore}
        </span>
      </div>

      {data.title && <h3 className="mt-2.5 text-sm font-bold text-slate-950">{data.title}</h3>}
      <p className="mt-1.5 text-sm text-slate-800 leading-relaxed break-words">{data.content}</p>

      {data.images && data.images.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {data.images.slice(0, 3).map((img, idx) => (
            <img key={`${img}-${idx}`} src={img} alt="Dianping check-in" className="w-24 h-20 rounded-lg object-cover border border-orange-100" />
          ))}
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span>Verified Visit Check-in</span>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1">
            <Heart size={13} className="text-[#FF6633]" /> {Math.max(1, data.likes || 12)}
          </span>
          <span className="inline-flex items-center gap-1">
            <MessageCircle size={13} /> {Math.max(0, data.replies || 2)}
          </span>
        </div>
      </div>
    </div>
  );
};
