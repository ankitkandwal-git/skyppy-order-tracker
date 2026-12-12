import { FiLoader } from "react-icons/fi";

export const Spinner = ({ size = "md", className = "" }) => {
  const sizes = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-9 w-9",
  };

  return (
    <FiLoader
      className={`animate-spin text-blue-600 dark:text-blue-400 ${sizes[size]} ${className}`}
      aria-hidden="true"
    />
  );
};

export const TableSkeleton = ({ rows = 5 }) => (
  <div className="space-y-3 p-4" aria-label="Loading orders">
    {Array.from({ length: rows }).map((_, idx) => (
      <div
        key={idx}
        className="flex items-center justify-between gap-4 rounded-xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60"
      >
        <div className="h-4 w-16 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-4 w-32 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-6 w-24 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="hidden h-4 w-28 animate-pulse rounded bg-slate-200 dark:bg-slate-800 sm:block" />
        <div className="h-8 w-36 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
      </div>
    ))}
  </div>
);

const Loader = ({ label = "Loading..." }) => (
  <div className="flex flex-col items-center justify-center gap-3 py-14 text-slate-500 dark:text-slate-400">
    <Spinner size="lg" />
    <p className="text-sm font-medium">{label}</p>
  </div>
);

export default Loader;
