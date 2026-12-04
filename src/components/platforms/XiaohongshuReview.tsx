import { ReviewData } from "@/types/review";
import { formatDistanceToNowStrict } from "date-fns";
import { Heart, Bookmark, MessageCircle } from "lucide-react";

export const XiaohongshuReview = ({ data }: { data: ReviewData }) => {
  const timeAgo = (() => {
    try {
      return formatDistanceToNowStrict(data.date, { addSuffix: true }).replace("about ", "");
    } catch {
      return "2 days ago";
    }
  })();

  return (
    <div className="bg-white border border-rose-200 rounded-xl p-4 sm:p-5 w-full max-w-xl mx-auto text-slate-900 shadow-sm">
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2.5 min-w-0">
          {data.avatar ? (
            <img src={data.avatar} alt={data.name} className="w-9 h-9 rounded-full object-cover border border-rose-200 shrink-0" />
          ) : (
            <div className="w-9 h-9 rounded-full bg-rose-100 text-[#FF2442] font-bold flex items-center justify-center shrink-0">
              {(data.name || "R").charAt(0).toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <div className="font-bold text-sm text-slate-900 truncate">{data.name}</div>
            <div className="text-[11px] text-slate-500">小红书 · Xiaohongshu RED · {timeAgo}</div>
          </div>
        </div>
        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#FF2442] text-white shrink-0">
          Follow
        </span>
      </div>

      {data.images && data.images.length > 0 && (
        <div className="mt-3 flex gap-2 overflow-hidden rounded-xl">
          {data.images.slice(0, 2).map((img, idx) => (
            <img key={`${img}-${idx}`} src={img} alt="RED note" className="h-44 flex-1 object-cover rounded-xl border border-slate-100" />
          ))}
        </div>
      )}

      {data.title && <h3 className="mt-3 text-base font-extrabold text-slate-950">{data.title}</h3>}
      <p className="mt-1.5 text-sm text-slate-800 leading-relaxed break-words">{data.content}</p>
      <div className="mt-2 flex flex-wrap gap-1.5 text-xs font-semibold text-[#1d4ed8]">
        <span>#ProductReview</span>
        <span>#TravelTips</span>
        <span>#HonestPick</span>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <Heart size={15} className="text-[#FF2442] fill-[#FF2442]" /> {Math.max(12, data.likes || 48)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Bookmark size={15} className="text-amber-500 fill-amber-400" /> {Math.max(6, data.shares || 19)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MessageCircle size={15} /> {Math.max(2, data.replies || 7)}
        </span>
      </div>
    </div>
  );
};
