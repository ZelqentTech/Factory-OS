import React, { useState } from "react";
import {
  Cpu,
  Layers,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Play,
  Check,
  Plus,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";
import { StatusBadge } from "../common/StatusBadge";
import { Modal } from "../common/Modal";

interface OperatorDashboardProps {
  onNavigateModule: (moduleKey: string) => void;
}

export const OperatorDashboard: React.FC<OperatorDashboardProps> = ({
  onNavigateModule,
}) => {
  const { workOrders = [], machines = [], updateWorkOrderProgress, logScrap } = useERPData();

  const [selectedWo, setSelectedWo] = useState<any>(null);
  const [producedAdd, setProducedAdd] = useState(5);
  const [rejectedAdd, setRejectedAdd] = useState(0);

  // Carlos's assigned machine
  const myMachine = machines[0] || {
    id: "MAC-01",
    name: "CNC Milling Station 01",
    code: "CNC-01",
    status: "Running",
    oeePercent: 88,
    operator: "Carlos Rodriguez",
  };

  // Work orders assigned to shop floor operator
  const myWorkOrders = workOrders.filter(
    (wo) => wo.status === "In Production" || wo.status === "Pending"
  );

  const handleUpdateProgress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWo) return;

    updateWorkOrderProgress(
      selectedWo.id,
      selectedWo.completedQuantity + Number(producedAdd),
      selectedWo.rejectedQuantity + Number(rejectedAdd)
    );

    if (Number(rejectedAdd) > 0) {
      logScrap({
        workOrderId: selectedWo.id,
        machineId: selectedWo.machineId,
        productId: selectedWo.productId,
        quantity: Number(rejectedAdd),
        reason: "Dimensional tolerance defect during machining pass",
        reportedBy: "Carlos Rodriguez",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      });
    }

    setSelectedWo(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-6 text-white shadow-xl">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-300 border border-blue-500/30">
            <UserCheck className="h-3.5 w-3.5 text-blue-400" />
            Machine Operator & Shop Floor Terminal
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight">Shift Operations Center</h1>
          <p className="text-xs text-blue-200 mt-1">
            Assigned station telemetry, job card execution, output logging & scrap reporting.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigateModule("work-orders")}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition shadow-md"
          >
            <Layers className="h-4 w-4" />
            Open All Work Orders
          </button>
        </div>
      </div>

      {/* Operator Shift Status & Station Telemetry */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Assigned Station</span>
            <StatusBadge status={myMachine.status} />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Cpu className="h-5 w-5 text-blue-500" />
              {myMachine.name}
            </h3>
            <p className="text-xs text-slate-500 font-mono mt-0.5">{myMachine.code} • Target Cycle: 4.2 min/unit</p>
          </div>
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between text-xs">
            <span className="text-slate-500">Live OEE Index:</span>
            <span className="font-extrabold text-blue-600 dark:text-blue-400">{myMachine.oeePercent}%</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Shift Biometric Punch</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-500">CLOCK-IN VERIFIED</span>
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Clock className="h-5 w-5 text-emerald-500" />
              Shift A (08:00 - 16:00)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Punch Time: 07:54 AM • Machine Lock Verified</p>
          </div>
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between text-xs">
            <span className="text-slate-500">Overtime Accumulated:</span>
            <span className="font-bold text-amber-500">+1.5 hrs</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Shift Safety Checklist</span>
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              PPE & Guard Inspection
            </h3>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
              ✓ All 5 Pre-start Safety Checks Passed
            </p>
          </div>
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400">
            Emergency E-Stop tested at 08:05 AM
          </div>
        </div>
      </div>

      {/* Assigned Job Cards Queue */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              My Station Job Cards & Work Orders
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Update units produced, report defective scrap & request material reload.
            </p>
          </div>
          <span className="text-xs font-mono font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-lg">
            {myWorkOrders.length} Queue Jobs
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {myWorkOrders.map((wo) => {
            const pct = Math.round((wo.completedQuantity / wo.targetQuantity) * 100);
            return (
              <div
                key={wo.id}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:border-blue-500/50 transition space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-blue-500">{wo.woNumber}</span>
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white mt-0.5">{wo.productName}</h4>
                    <p className="text-[10px] text-slate-400">SKU: {wo.sku}</p>
                  </div>
                  <StatusBadge status={wo.status} />
                </div>

                {/* Progress bar */}
                <div>
                  <div className="flex justify-between text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
                    <span>Target: {wo.targetQuantity} units</span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">{wo.completedQuantity} / {wo.targetQuantity} ({pct}%)</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div className="h-full bg-blue-600 rounded-full" style={{ width: `${Math.min(pct, 100)}%` }} />
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between gap-2 border-t border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] text-rose-500 font-semibold">
                    Scrap: {wo.rejectedQuantity} units
                  </span>
                  <button
                    onClick={() => setSelectedWo(wo)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 text-white px-3 py-1.5 text-xs font-semibold hover:bg-blue-500 transition shadow-xs"
                  >
                    <Plus className="h-3.5 w-3.5" /> Log Output
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Update Output Modal */}
      {selectedWo && (
        <Modal isOpen={!!selectedWo} onClose={() => setSelectedWo(null)} title={`Log Output for ${selectedWo.woNumber}`} maxWidth="md">
          <form onSubmit={handleUpdateProgress} className="space-y-4">
            <div className="p-3 rounded-lg bg-blue-500/10 text-xs text-blue-600 dark:text-blue-400 font-semibold">
              {selectedWo.productName} ({selectedWo.sku})
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Add Good Finished Units
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  value={producedAdd}
                  onChange={(e) => setProducedAdd(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs font-bold text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Add Defective / Scrap Units
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  value={rejectedAdd}
                  onChange={(e) => setRejectedAdd(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs font-bold text-rose-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3">
              <button
                type="button"
                onClick={() => setSelectedWo(null)}
                className="rounded-lg border border-slate-200 dark:border-slate-800 px-4 py-2 text-xs text-slate-600 dark:text-slate-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-blue-600 text-white px-4 py-2 text-xs font-semibold hover:bg-blue-500"
              >
                Submit Shift Output
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
