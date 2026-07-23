import React from "react";

interface StatusBadgeProps {
  status: string;
  size?: "sm" | "md" | "lg";
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = "md" }) => {
  const getStyle = (s: string) => {
    const val = s.toLowerCase();
    if (
      val.includes("running") ||
      val.includes("passed") ||
      val.includes("delivered") ||
      val.includes("completed") ||
      val.includes("paid") ||
      val.includes("active") ||
      val.includes("approved") ||
      val.includes("present") ||
      val.includes("success")
    ) {
      return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
    }
    if (
      val.includes("in production") ||
      val.includes("in progress") ||
      val.includes("in transit") ||
      val.includes("planning") ||
      val.includes("quality") ||
      val.includes("scheduled") ||
      val.includes("partially")
    ) {
      return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20";
    }
    if (
      val.includes("idle") ||
      val.includes("pending") ||
      val.includes("conditional") ||
      val.includes("under review") ||
      val.includes("low") ||
      val.includes("warning")
    ) {
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
    }
    if (
      val.includes("breakdown") ||
      val.includes("rejected") ||
      val.includes("overdue") ||
      val.includes("cancelled") ||
      val.includes("unpaid") ||
      val.includes("absent") ||
      val.includes("critical")
    ) {
      return "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20";
    }
    if (val.includes("maintenance")) {
      return "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20";
    }
    return "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20";
  };

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-xs font-medium",
    lg: "px-3 py-1.5 text-sm font-semibold",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${getStyle(
        status
      )} ${sizeClasses[size]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-75" />
      {status}
    </span>
  );
};
