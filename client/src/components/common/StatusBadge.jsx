import { memo } from "react";
import { getStatusConfig } from "../../utils/statusColor";

const StatusBadge = memo(({ status }) => {
  const config = getStatusConfig(status);

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide ${config.badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  );
});

StatusBadge.displayName = "StatusBadge";

export default StatusBadge;
