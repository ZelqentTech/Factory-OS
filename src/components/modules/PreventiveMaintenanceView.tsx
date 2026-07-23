import React from "react";
import { Wrench, Calendar, CheckSquare, Clock, User, DollarSign } from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";
import { StatusBadge } from "../common/StatusBadge";

export const PreventiveMaintenanceView: React.FC = () => {
  const { pmTasks } = useERPData();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Preventive Maintenance & Spare Parts
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Scheduled PM tasks, technician service logs, spare parts usage & equipment lifetime extension.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pmTasks.map((t) => (
          <div
            key={t.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs"
          >
            <div className="flex items-center justify-between mb-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Wrench className="h-4 w-4 text-purple-500" />
                <div>
                  <h3 className="font-bold text-xs text-slate-900 dark:text-white">{t.taskTitle}</h3>
                  <p className="text-[10px] text-slate-400">{t.machineName}</p>
                </div>
              </div>
              <StatusBadge status={t.status} size="sm" />
            </div>

            {/* Checklist */}
            <div className="space-y-2 mb-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Service Checklist Verification
              </span>
              {t.checklist.map((ck) => (
                <div
                  key={ck.id}
                  className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                >
                  <CheckSquare
                    className={`h-4 w-4 ${
                      ck.completed ? "text-emerald-500" : "text-slate-300 dark:text-slate-600"
                    }`}
                  />
                  <span className={ck.completed ? "line-through opacity-70" : ""}>
                    {ck.item}
                  </span>
                </div>
              ))}
            </div>

            {/* Tech & Cost */}
            <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-200 dark:border-slate-800 text-slate-500">
              <span className="flex items-center gap-1">
                <User className="h-3.5 w-3.5 text-slate-400" /> {t.assignedTechnician}
              </span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                Est Cost: ${t.estimatedCost}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
