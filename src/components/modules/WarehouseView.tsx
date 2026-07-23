import React, { useState } from "react";
import { Building2, Layers, ArrowRightLeft, Package, CheckCircle } from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";
import { Modal } from "../common/Modal";

export const WarehouseView: React.FC = () => {
  const { warehouses, inventory, adjustStock } = useERPData();
  const [isTransferOpen, setIsTransferOpen] = useState(false);
  const [selectedMat, setSelectedMat] = useState(inventory[0]?.id || "");
  const [transferQty, setTransferQty] = useState(20);

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    const item = inventory.find((i) => i.id === selectedMat);
    if (!item) return;

    adjustStock(item.id, -Number(transferQty), "Transfer", "Rack B-02-1", `TRF-${Date.now().toString().slice(-4)}`);
    setIsTransferOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Warehouses & Rack Bin Spatial Matrix
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Multi-depot storage capacity, aisle rack mapping & inter-warehouse stock transfer routing.
          </p>
        </div>

        <button
          onClick={() => setIsTransferOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition shadow-xs"
        >
          <ArrowRightLeft className="h-4 w-4" />
          Transfer Stock Between Racks
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {warehouses.map((wh) => (
          <div
            key={wh.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs"
          >
            <div className="flex items-center gap-3 mb-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-xs text-slate-900 dark:text-white">{wh.name}</h3>
                <p className="text-[10px] text-slate-400">Code: {wh.code} | Manager: {wh.managerName}</p>
              </div>
            </div>

            <div className="space-y-3 mb-4 text-xs">
              <div>
                <div className="flex justify-between text-slate-500 mb-1">
                  <span>Capacity Utilization</span>
                  <span className="font-bold text-slate-900 dark:text-white">{wh.utilizationPercent}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: `${wh.utilizationPercent}%` }} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] p-2 rounded-lg bg-slate-50 dark:bg-slate-800/40">
                <div>
                  <span className="text-slate-400 block">Total Aisle Racks</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{wh.totalRacks} Racks</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Active Bins</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{wh.activeBins} Bins</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stock Transfer Modal */}
      <Modal isOpen={isTransferOpen} onClose={() => setIsTransferOpen(false)} title="Inter-Warehouse Stock Transfer" maxWidth="md">
        <form onSubmit={handleTransfer} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
              Select Material SKU to Move
            </label>
            <select
              value={selectedMat}
              onChange={(e) => setSelectedMat(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            >
              {inventory.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.name} ({i.availableStock} {i.unit} in {i.rackLocation})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
              Transfer Quantity
            </label>
            <input
              type="number"
              min="1"
              value={transferQty}
              onChange={(e) => setTransferQty(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={() => setIsTransferOpen(false)}
              className="rounded-lg border border-slate-200 dark:border-slate-800 px-4 py-2 text-xs text-slate-600 dark:text-slate-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 text-white px-4 py-2 text-xs font-semibold hover:bg-blue-500 shadow-xs"
            >
              Dispatch Transfer
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
