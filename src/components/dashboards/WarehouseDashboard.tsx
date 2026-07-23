import React, { useState } from "react";
import {
  Package,
  Boxes,
  Building2,
  AlertTriangle,
  QrCode,
  ArrowRight,
  TrendingDown,
  Truck,
  Plus,
} from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";
import { KpiCard } from "../common/KpiCard";
import { Modal } from "../common/Modal";

interface WarehouseDashboardProps {
  onNavigateModule: (moduleKey: string) => void;
}

export const WarehouseDashboard: React.FC<WarehouseDashboardProps> = ({
  onNavigateModule,
}) => {
  const {
    inventory = [],
    finishedGoods = [],
    warehouses = [],
    purchaseOrders = [],
    adjustStockLevel,
  } = useERPData();

  const [selectedMat, setSelectedMat] = useState<any>(null);
  const [newStockVal, setNewStockVal] = useState(0);

  const lowStock = inventory.filter((i) => i.availableStock <= i.reorderLevel);
  const totalValuation = inventory.reduce(
    (acc, i) => acc + i.availableStock * i.unitCost,
    0
  );
  const totalFgUnits = finishedGoods.reduce((acc, f) => acc + f.availableQty, 0);

  const handleAdjust = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMat) return;

    adjustStockLevel(selectedMat.id, Number(newStockVal), "Warehouse Stock Adjustment");
    setSelectedMat(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-gradient-to-r from-amber-900 via-slate-900 to-amber-950 p-6 text-white shadow-xl">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-300 border border-amber-500/30">
            <Building2 className="h-3.5 w-3.5 text-amber-400" />
            Supply Chain & Storage Management
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight">Warehouse Command</h1>
          <p className="text-xs text-amber-100 mt-1">
            Raw materials valuation, rack space utilization, lot tracking & stock audit.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigateModule("inventory")}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-500 transition shadow-md"
          >
            <Package className="h-4 w-4" />
            Full Raw Inventory
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="Raw Stock Valuation"
          value={`$${totalValuation.toLocaleString()}`}
          change="Across 3 Plant Depots"
          isPositive={true}
          icon={Package}
          iconColor="text-amber-500"
          subtitle={`${inventory.length} Stock SKUs`}
        />

        <KpiCard
          title="Finished Goods Stock"
          value={`${totalFgUnits.toLocaleString()} units`}
          change="Ready for shipment"
          isPositive={true}
          icon={Boxes}
          iconColor="text-blue-500"
          subtitle={`${finishedGoods.length} Finished SKUs`}
        />

        <KpiCard
          title="Low Stock Reorders"
          value={lowStock.length}
          change={lowStock.length > 0 ? "Reorder trigger active" : "Normal"}
          isPositive={lowStock.length === 0}
          icon={AlertTriangle}
          iconColor="text-rose-500"
          subtitle="Critical Thresholds"
        />

        <KpiCard
          title="Storage Depots & Racks"
          value={warehouses.length}
          change="89% Avg Rack Capacity"
          isPositive={true}
          icon={Building2}
          iconColor="text-purple-500"
          subtitle="Main Plant Depots"
        />
      </div>

      {/* Low Stock Items Action Table */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              Low Material Stock & Reorder Triggers
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Items at or below minimum reorder levels requiring immediate PO issuing.
            </p>
          </div>
          <button
            onClick={() => onNavigateModule("purchase")}
            className="text-xs font-semibold text-blue-500 hover:underline flex items-center gap-1"
          >
            Create PO <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="space-y-2">
          {lowStock.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 rounded-xl border border-amber-500/30 bg-amber-50/40 dark:bg-amber-950/20 text-xs"
            >
              <div>
                <p className="font-bold text-slate-900 dark:text-white">{item.name}</p>
                <p className="text-[10px] text-slate-400">
                  SKU: {item.sku} | Location: {item.warehouseName} ({item.rackLocation})
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="font-extrabold text-rose-500">
                    {item.availableStock} {item.unit}
                  </p>
                  <p className="text-[10px] text-slate-400">Min Reorder: {item.reorderLevel}</p>
                </div>

                <button
                  onClick={() => {
                    setSelectedMat(item);
                    setNewStockVal(item.availableStock + 100);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-semibold text-xs hover:bg-amber-500"
                >
                  Adjust Stock
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Adjust Stock Modal */}
      {selectedMat && (
        <Modal isOpen={!!selectedMat} onClose={() => setSelectedMat(null)} title={`Stock Adjustment: ${selectedMat.name}`} maxWidth="md">
          <form onSubmit={handleAdjust} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                New Available Quantity ({selectedMat.unit})
              </label>
              <input
                type="number"
                required
                min={0}
                value={newStockVal}
                onChange={(e) => setNewStockVal(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white font-bold"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3">
              <button
                type="button"
                onClick={() => setSelectedMat(null)}
                className="rounded-lg border border-slate-200 dark:border-slate-800 px-4 py-2 text-xs text-slate-600 dark:text-slate-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-amber-600 text-white px-4 py-2 text-xs font-semibold hover:bg-amber-500"
              >
                Confirm Stock Adjustment
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
