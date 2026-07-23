import React, { useState } from "react";
import { Layers, Play, Pause, CheckCircle2, XCircle, Plus, Clock, User, Cpu } from "lucide-react";
import { DataTable, Column } from "../common/DataTable";
import { StatusBadge } from "../common/StatusBadge";
import { Modal } from "../common/Modal";
import { useERPData } from "../../context/ERPDataContext";
import { WorkOrder } from "../../types";

export const WorkOrdersView: React.FC = () => {
  const { workOrders, updateWorkOrderProgress, machines, boms, createWorkOrder } = useERPData();

  const [activeWoModal, setActiveWoModal] = useState<WorkOrder | null>(null);
  const [logQtyCompleted, setLogQtyCompleted] = useState(10);
  const [logQtyRejected, setLogQtyRejected] = useState(0);

  const [isNewWoOpen, setIsNewWoOpen] = useState(false);
  const [prodId, setProdId] = useState(boms[0]?.productId || "");
  const [targetQty, setTargetQty] = useState(50);
  const [macId, setMacId] = useState(machines[0]?.id || "");

  const handleLogProgress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeWoModal) return;

    updateWorkOrderProgress(
      activeWoModal.id,
      Number(logQtyCompleted),
      Number(logQtyRejected)
    );

    setActiveWoModal(null);
  };

  const handleCreateWo = (e: React.FormEvent) => {
    e.preventDefault();
    const p = boms.find((b) => b.productId === prodId) || boms[0];
    const m = machines.find((mac) => mac.id === macId) || machines[0];

    createWorkOrder({
      productId: p.productId,
      productName: p.productName,
      sku: p.sku,
      targetQuantity: Number(targetQty),
      completedQuantity: 0,
      rejectedQuantity: 0,
      machineId: m.id,
      machineName: m.name,
      operatorId: "USR-09",
      operatorName: "Carlos Rodriguez",
      startDate: new Date().toISOString().slice(0, 10),
      targetCompletionDate: new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10),
      status: "In Production",
      priority: "Normal",
    });

    setIsNewWoOpen(false);
  };

  const columns: Column<WorkOrder>[] = [
    {
      key: "workOrderNumber",
      header: "WO #",
      render: (r) => (
        <span className="font-bold text-blue-600 dark:text-blue-400 font-mono">
          {r.workOrderNumber}
        </span>
      ),
    },
    {
      key: "productName",
      header: "Product / SKU",
      render: (r) => (
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">{r.productName}</p>
          <p className="text-[10px] text-slate-400">SKU: {r.sku}</p>
        </div>
      ),
    },
    {
      key: "machineName",
      header: "Machine Center",
      render: (r) => (
        <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
          <Cpu className="h-3.5 w-3.5 text-blue-500" />
          <span>{r.machineName}</span>
        </div>
      ),
    },
    {
      key: "operatorName",
      header: "Operator",
      render: (r) => (
        <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
          <User className="h-3 w-3" />
          <span>{r.operatorName}</span>
        </div>
      ),
    },
    {
      key: "progress",
      header: "Completed / Target",
      render: (r) => {
        const pct = Math.round((r.completedQuantity / r.targetQuantity) * 100);
        return (
          <div className="w-32">
            <div className="flex justify-between text-[10px] text-slate-500 mb-0.5 font-mono">
              <span>{r.completedQuantity} / {r.targetQuantity}</span>
              <span>{pct}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      },
    },
    {
      key: "rejectedQuantity",
      header: "Rejections",
      render: (r) => (
        <span className={r.rejectedQuantity > 0 ? "text-rose-500 font-bold" : "text-slate-400"}>
          {r.rejectedQuantity} Pcs
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (r) => <StatusBadge status={r.status} />,
    },
    {
      key: "actions",
      header: "Operator Terminal",
      sortable: false,
      render: (r) => (
        <button
          onClick={() => setActiveWoModal(r)}
          className="inline-flex items-center gap-1 rounded-lg bg-blue-600 text-white px-2.5 py-1 text-xs font-semibold hover:bg-blue-500 transition"
        >
          <Play className="h-3 w-3" /> Log Yield
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Shop Floor Work Orders Execution
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time batch yield logging, scrap/rejection recording, operator tracking & line speed.
          </p>
        </div>

        <button
          onClick={() => setIsNewWoOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition shadow-xs"
        >
          <Plus className="h-4 w-4" />
          Schedule Work Order
        </button>
      </div>

      <DataTable
        data={workOrders}
        columns={columns}
        title="Active Shop Floor Work Orders"
        searchPlaceholder="Search WO #, product, machine..."
      />

      {/* Operator Yield Logging Modal */}
      {activeWoModal && (
        <Modal
          isOpen={!!activeWoModal}
          onClose={() => setActiveWoModal(null)}
          title={`Log Production Yield for ${activeWoModal.workOrderNumber}`}
          maxWidth="md"
        >
          <form onSubmit={handleLogProgress} className="space-y-4">
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 text-xs space-y-1">
              <p className="font-semibold text-slate-900 dark:text-white">
                {activeWoModal.productName}
              </p>
              <p className="text-slate-500">
                Machine: {activeWoModal.machineName} | Target: {activeWoModal.targetQuantity} units
              </p>
              <p className="text-blue-500 font-mono font-bold">
                Current Completed: {activeWoModal.completedQuantity} units
              </p>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
                Additional Good Units Produced Today
              </label>
              <input
                type="number"
                min="0"
                value={logQtyCompleted}
                onChange={(e) => setLogQtyCompleted(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
                Defective / Rejected Units Logged
              </label>
              <input
                type="number"
                min="0"
                value={logQtyRejected}
                onChange={(e) => setLogQtyRejected(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3">
              <button
                type="button"
                onClick={() => setActiveWoModal(null)}
                className="rounded-lg border border-slate-200 dark:border-slate-800 px-4 py-2 text-xs text-slate-600 dark:text-slate-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-blue-600 text-white px-4 py-2 text-xs font-semibold hover:bg-blue-500 shadow-xs"
              >
                Save Batch Log
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* New Work Order Modal */}
      <Modal isOpen={isNewWoOpen} onClose={() => setIsNewWoOpen(false)} title="Create Work Order" maxWidth="md">
        <form onSubmit={handleCreateWo} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
              Product Catalog (BOM)
            </label>
            <select
              value={prodId}
              onChange={(e) => setProdId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            >
              {boms.map((b) => (
                <option key={b.productId} value={b.productId}>
                  {b.productName} ({b.sku})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
              Target Units
            </label>
            <input
              type="number"
              min="1"
              value={targetQty}
              onChange={(e) => setTargetQty(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
              Workstation Machine
            </label>
            <select
              value={macId}
              onChange={(e) => setMacId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            >
              {machines.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.code}: {m.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={() => setIsNewWoOpen(false)}
              className="rounded-lg border border-slate-200 dark:border-slate-800 px-4 py-2 text-xs text-slate-600 dark:text-slate-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 text-white px-4 py-2 text-xs font-semibold hover:bg-blue-500"
            >
              Dispatch to Floor
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
