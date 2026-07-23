import React from "react";
import { BarChart3, Download, TrendingUp, Cpu, DollarSign, Layers } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

export const ReportsAnalyticsView: React.FC = () => {
  const oeeTrend = [
    { week: "W1", Availability: 88, Performance: 84, Quality: 96, OverallOEE: 71 },
    { week: "W2", Availability: 90, Performance: 86, Quality: 97, OverallOEE: 75 },
    { week: "W3", Availability: 92, Performance: 88, Quality: 98, OverallOEE: 79 },
    { week: "W4", Availability: 94, Performance: 89, Quality: 98, OverallOEE: 82 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Executive Intelligence & Factory Analytics
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Plant OEE trends, scrap loss variance, operational cost roll-up & executive reporting.
          </p>
        </div>

        <button
          onClick={() => window.open("/api/export/csv?type=oee", "_blank")}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 px-4 py-2 text-xs font-semibold hover:opacity-90 transition shadow-xs"
        >
          <Download className="h-4 w-4" />
          Export Executive CSV Report
        </button>
      </div>

      {/* Main OEE Trend Chart */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
          Weekly Plant OEE Efficiency Comparison (%)
        </h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={oeeTrend}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="week" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#334155",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Bar dataKey="Availability" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Performance" fill="#a855f7" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Quality" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
