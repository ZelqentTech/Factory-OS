import React from "react";
import { Factory, Cog, Sparkles, Activity } from "lucide-react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = "md",
  showTagline = true,
  className = "",
}) => {
  const iconSizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-12 w-12 text-base",
  };

  const textSizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-xl",
  };

  const factoryIconSizes = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6",
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Animated Emblem Logo */}
      <div className="relative group shrink-0 cursor-pointer">
        {/* Animated Glow Halo */}
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-500 opacity-70 blur-md group-hover:opacity-100 group-hover:blur-lg transition-all duration-500 animate-pulse" />

        {/* Outer Shell */}
        <div
          className={`${iconSizes[size]} relative flex items-center justify-center rounded-2xl bg-slate-900 border border-slate-700/90 text-white shadow-2xl overflow-hidden group-hover:scale-105 transition-transform duration-300`}
        >
          {/* Animated Background Gears */}
          <div className="absolute inset-0 flex items-center justify-center opacity-25 text-amber-400 pointer-events-none">
            <Cog className="h-10 w-10 animate-[spin_16s_linear_infinite]" />
          </div>
          <div className="absolute -top-2 -left-2 opacity-20 text-emerald-400 pointer-events-none">
            <Cog className="h-6 w-6 animate-[spin_10s_linear_infinite_reverse]" />
          </div>

          {/* Center Factory Icon */}
          <div className="relative z-10 flex items-center justify-center">
            <Factory className={`${factoryIconSizes[size]} text-amber-400 group-hover:text-amber-300 transition-colors duration-300 drop-shadow-[0_2px_8px_rgba(245,158,11,0.5)]`} />
          </div>

          {/* Shimmer Light Beam */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
        </div>

        {/* Live Status Pulse Dot */}
        <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5 z-20">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 border border-slate-900"></span>
        </span>
      </div>

      {/* Website Name & Sub-details */}
      <div className="flex flex-col min-w-0">
        <div className="flex items-center gap-1.5">
          <span
            className={`${textSizes[size]} font-black tracking-tight text-slate-900 dark:text-white truncate flex items-center gap-1`}
          >
            Factory<span className="text-amber-500">OS</span>
          </span>
          <span className="rounded-full bg-gradient-to-r from-amber-500/20 to-emerald-500/20 border border-amber-500/40 px-2 py-0.5 text-[10px] font-extrabold text-amber-600 dark:text-amber-400 shrink-0 shadow-xs flex items-center gap-1">
            <span>360</span>
            <span className="text-[11px]">🇮🇳</span>
          </span>
        </div>
        {showTagline && (
          <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate flex items-center gap-1.5 mt-0.5 font-medium">
            <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
              <Activity className="h-3 w-3 text-emerald-500 animate-pulse" />
              Pune Plant, MH
            </span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">ISO 9001</span>
          </p>
        )}
      </div>
    </div>
  );
};
