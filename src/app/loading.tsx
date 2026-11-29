export default function Loading() {
  return (
    <div className="min-h-[75vh] w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-pulse">
      {/* Hero Skeleton */}
      <div className="h-32 sm:h-40 w-full rounded-xl bg-slate-200/80 mb-6" />

      {/* Preview + Editor Skeleton */}
      <div className="h-72 w-full rounded-xl bg-white border border-slate-200 p-6 mb-6">
        <div className="h-6 w-40 bg-slate-200 rounded mb-4" />
        <div className="h-44 max-w-2xl mx-auto bg-slate-100 rounded-xl" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 h-64 rounded-xl bg-white border border-slate-200" />
        <div className="xl:col-span-1 h-64 rounded-xl bg-slate-100 border border-slate-200" />
      </div>
    </div>
  );
}
