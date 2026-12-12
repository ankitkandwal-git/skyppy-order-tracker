export const STATUS_CONFIG = {
  PLACED: {
    label: "Placed",
    badge:
      "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20 dark:bg-blue-950/60 dark:text-blue-300 dark:ring-blue-400/30",
    dot: "bg-blue-500",
  },
  ACCEPTED: {
    label: "Accepted",
    badge:
      "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-400/30",
    dot: "bg-amber-500",
  },
  PICKED_UP: {
    label: "Picked Up",
    badge:
      "bg-orange-50 text-orange-700 ring-1 ring-inset ring-orange-600/20 dark:bg-orange-950/60 dark:text-orange-300 dark:ring-orange-400/30",
    dot: "bg-orange-500",
  },
  DELIVERED: {
    label: "Delivered",
    badge:
      "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-400/30",
    dot: "bg-emerald-500",
  },
};

export const getStatusConfig = (status) =>
  STATUS_CONFIG[status] || {
    label: status || "Unknown",
    badge:
      "bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-600/20 dark:bg-slate-800 dark:text-slate-300",
    dot: "bg-slate-400",
  };
