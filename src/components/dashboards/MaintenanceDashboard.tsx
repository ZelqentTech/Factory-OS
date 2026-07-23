import React from "react";
import {
  Wrench,
  Cpu,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Plus,
  Activity,
  ArrowRight,
} from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";
import { KpiCard } from "../common/KpiCard";
import { StatusBadge } from "../common/StatusBadge";

interface MaintenanceDashboardProps {
  onNavigateModule: (moduleKey: string) => void;
}

export const MaintenanceDashboard: React.FC<MaintenanceDashboardProps> = ({
  onNavigateModule,
}) => {
  const { maintenanceTasks = [], machines = [] } = useERPData();

  const pendingTasks = maintenanceTasks.filter((t) => t.status !== "Completed");
  const overdueTasks = maintenanceTasks.filter((t) => t.status === "Overdue");
  const runningMachines = machines.filter((m) => m.status === "Running").length;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-6 text-white shadow-xl">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-300 border border-blue-500/30">
            <Wrench className="h-3.5 w-3.5 text-blue-400" />
            Plant Reliability & Preventive Maintenance Terminal
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight">Machine Health & Maintenance</h1>
          <p className="text-xs text-blue-200 mt-1">
            Machine breakdown alerts, vibration/temp IoT sensors, spare parts & PM schedules.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigateModule("maintenance")}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition shadow-md"
          >
            <Wrench className="h-4 w-4" />
            Full Maintenance Schedule
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="Active Machines"
          value={`${runningMachines} / ${machines.length}`}
          change="92.5% Uptime Rate"
          isPositive={true}
          icon={Cpu}
          iconColor="text-blue-500"
          subtitle="Shop Floor Equipment"
        />

        <KpiCard
          title="Pending PM Tasks"
          value={pendingTasks.length}
          change="Routine Servicing"
          isPositive={true}
          icon={Wrench}
          iconColor="text-purple-500"
          subtitle="Preventive Maintenance"
        />

        <KpiCard
          title="Overdue Servicing Tickets"
          value={overdueTasks.length}
          change={overdueTasks.length > 0 ? "High Breakdown Risk" : "Zero Overdue"}
          isPositive={overdueTasks.length === 0}
          icon={AlertTriangle}
          iconColor="text-rose-500"
          subtitle="Urgent Servicing"
        />

        <KpiCard
          title="Mean Time To Repair (MTTR)"
          value="42 min"
          change="-8 min vs last quarter"
          isPositive={true}
          icon={Activity}
          iconColor="text-emerald-500"
          subtitle="Efficiency Metric"
        />
      </div>

      {/* PM Servicing Schedule Table */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Active Servicing & PM Schedule</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Scheduled oil changes, filter replacements & bearing lube.</p>
          </div>
          <button onClick={() => onNavigateModule("maintenance")} className="text-xs font-semibold text-blue-500 hover:underline flex items-center gap-1">
            View All PM Tasks <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="space-y-2">
          {maintenanceTasks.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-xs"
            >
              <div>
                <p className="font-bold text-slate-900 dark:text-white">{t.title}</p>
                <p className="text-[10px] text-slate-400">Machine: {t.machineName} | Assigned: {t.assignedTechnician}</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="font-semibold text-slate-900 dark:text-white">Due: {t.nextDueDate}</p>
                  <p className="text-[10px] text-slate-400">Type: {t.taskType}</p>
                </div>
                <StatusBadge status={t.status} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
