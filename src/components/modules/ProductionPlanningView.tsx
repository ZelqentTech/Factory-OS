import React, { useState } from "react";
import { Calendar, Clock, Cpu, Layers, Play, CheckCircle2, AlertCircle } from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";
import { StatusBadge } from "../common/StatusBadge";

export const ProductionPlanningView: React.FC = () => {
  const { workOrders, machines, boms } = useERPData();
  const [selectedShift, setSelectedShift] = useState("Shift 1 (06:00-14:00)");

  const scheduleDays = [
    { day: "Mon 20 Jul", date: "2026-07-20" },
    { day: "Tue 21 Jul", date: "2026-07-21" },
    { day: "Wed 22 Jul (Today)", date: "2026-07-22" },
    { day: "Thu 23 Jul", date: "2026-07-23" },
    { day: "Fri 24 Jul", date: "2026-07-24" },
    { day: "Sat 25 Jul", date: "2026-07-25" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Master Production Schedule & Capacity Planning
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Plant shift rosters, machine load allocation, Gantt timelines & bottleneck prevention.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedShift}
            onChange={(e) => setSelectedShift(e.target.value)}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200"
          >
            <option value="Shift 1 (06:00-14:00)">Shift 1 (06:00 - 14:00)</option>
            <option value="Shift 2 (14:00-22:00)">Shift 2 (14:00 - 22:00)</option>
            <option value="Shift 3 (22:00-06:00)">Shift 3 (22:00 - 06:00)</option>
          </select>
        </div>
      </div>

      {/* Capacity Utilization Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {machines.slice(0, 3).map((m) => {
          const activeWo = workOrders.find((w) => w.machineId === m.id && w.status === "In Production");
          return (
            <div
              key={m.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-xs text-slate-900 dark:text-white">
                  {m.code}: {m.name}
                </span>
                <StatusBadge status={m.status} size="sm" />
              </div>

              <div className="mt-3 space-y-2">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Shift Load Capacity</span>
                  <span className="font-bold text-slate-900 dark:text-white">{m.availabilityPercent}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full"
                    style={{ width: `${m.availabilityPercent}%` }}
                  />
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2">
                  Current Job: <strong className="text-slate-800 dark:text-slate-200">{activeWo ? activeWo.productName : "Idle / Available for Schedule"}</strong>
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Visual Gantt Schedule Timeline Table */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="h-4 w-4 text-blue-500" />
            Shift Gantt Timeline (6-Day Window)
          </h3>
          <span className="text-xs text-slate-400">Drag to reassign machines</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-3 w-48 font-semibold">Machine / Workstation</th>
                {scheduleDays.map((d) => (
                  <th key={d.date} className="p-3 font-semibold text-center min-w-[140px] border-l border-slate-200 dark:border-slate-800">
                    {d.day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {machines.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">
                    <div className="flex items-center gap-2">
                      <Cpu className="h-4 w-4 text-blue-500" />
                      <div>
                        <p>{m.code}</p>
                        <p className="text-[10px] text-slate-400 font-normal">{m.section}</p>
                      </div>
                    </div>
                  </td>

                  {scheduleDays.map((d) => {
                    const wos = workOrders.filter((w) => w.machineId === m.id);
                    const matchedWo = wos[0]; // Simple match for visual gantt display

                    return (
                      <td key={d.date} className="p-2 border-l border-slate-200 dark:border-slate-800 vertical-align-top">
                        {matchedWo ? (
                          <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/30 text-[11px] space-y-1">
                            <span className="font-bold text-blue-600 dark:text-blue-400 block truncate">
                              {matchedWo.workOrderNumber}
                            </span>
                            <p className="text-slate-700 dark:text-slate-300 font-medium truncate">
                              {matchedWo.productName}
                            </p>
                            <div className="flex justify-between items-center text-[10px] text-slate-400">
                              <span>Target: {matchedWo.targetQuantity}</span>
                              <StatusBadge status={matchedWo.status} size="sm" />
                            </div>
                          </div>
                        ) : (
                          <div className="h-14 rounded-lg border border-dashed border-slate-200 dark:border-slate-800 flex items-center justify-center text-[10px] text-slate-400">
                            Available Slot
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
