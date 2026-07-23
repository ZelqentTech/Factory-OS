import React, { useState } from "react";
import { Package, Plus, AlertTriangle, ArrowUpRight, ArrowDownRight, QrCode, Building2 } from "lucide-react";
import { DataTable, Column } from "../common/DataTable";
import { StatusBadge } from "../common/StatusBadge";
import { Modal } from "../common/Modal";
import { useERPData } from "../../context/ERPDataContext";
import { useAuth } from "../../context/AuthContext";
import { InventoryItem, StockMovement } from "../../types";

export const RawMaterialInventoryView: React.FC = () => {
  const { inventory, adjustStock, addInventoryItem, stockMovements } = useERPData();
  const { factory } = useAuth();
  const currencySymbol = factory.currency || "₹";
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [adjustQty, setAdjustQty] = useState(50);
  const [adjustType, setAdjustType] = useState<StockMovement["type"]>("GRN Receive");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form
  const [sku, setSku] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState<InventoryItem["category"]>("Raw Material");
  const [unit, setUnit] = useState("Pcs");
  const [stock, setStock] = useState(100);
  const [unitCost, setUnitCost] = useState(25);
  const [reorderLevel, setReorderLevel] = useState(30);

  const handleAdjustStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;

    const change = adjustType.includes("Receive") ? Number(adjustQty) : -Number(adjustQty);
    adjustStock(
      selectedItem.id,
      change,
      adjustType,
      selectedItem.rackLocation,
      `MAN-ADJ-${Date.now().toString().slice(-4)}`
    );

    setSelectedItem(null);
  };

  const handleCreateItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sku || !name) return;

    addInventoryItem({
      sku,
      name,
      category,
      unit,
      currentStock: Number(stock),
      reservedStock: 0,
      minimumStock: Math.round(Number(stock) * 0.2),
      maximumStock: Number(stock) * 5,
      reorderLevel: Number(reorderLevel),
      unitCost: Number(unitCost),
      warehouseId: "WH-01",
      warehouseName: "Main Raw Material Depot A",
      rackLocation: "Rack A-01-1",
      supplierName: "Nippon Steel & Metals Co",
      barcode: `890${Date.now().toString().slice(-9)}`,
      lastRestockedDate: new Date().toISOString().slice(0, 10),
    });

    setIsAddModalOpen(false);
  };

  const columns: Column<InventoryItem>[] = [
    {
      key: "sku",
      header: "SKU Code",
      render: (r) => <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{r.sku}</span>,
    },
    {
      key: "name",
      header: "Material Description",
      render: (r) => (
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">{r.name}</p>
          <p className="text-[10px] text-slate-400">{r.category} | Supplier: {r.supplierName}</p>
        </div>
      ),
    },
    {
      key: "rackLocation",
      header: "Warehouse Rack",
      render: (r) => (
        <span className="inline-flex items-center gap-1 font-mono text-xs bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-700 dark:text-slate-300">
          <Building2 className="h-3 w-3 text-slate-400" />
          {r.rackLocation}
        </span>
      ),
    },
    {
      key: "availableStock",
      header: "Available Stock",
      render: (r) => {
        const isLow = r.availableStock <= r.reorderLevel;
        return (
          <div>
            <span className={`font-bold ${isLow ? "text-rose-600 dark:text-rose-400" : "text-slate-900 dark:text-white"}`}>
              {r.availableStock} {r.unit}
            </span>
            {isLow && <span className="block text-[9px] font-bold text-rose-500 uppercase">Below Reorder Level</span>}
          </div>
        );
      },
    },
    {
      key: "unitCost",
      header: `Unit Cost (${currencySymbol})`,
      render: (r) => `${currencySymbol}${r.unitCost.toFixed(2)}`,
    },
    {
      key: "totalValue",
      header: `Total Value (${currencySymbol})`,
      render: (r) => <span className="font-bold">{currencySymbol}{r.totalValue.toLocaleString()}</span>,
    },
    {
      key: "actions",
      header: "Quick Stock Adjust",
      sortable: false,
      render: (r) => (
        <button
          onClick={() => setSelectedItem(r)}
          className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-700 transition"
        >
          Adjust Stock
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Raw Materials & Components Inventory
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Multi-rack stock tracking, reorder buffer warnings, valuation & audit logs.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(false)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition shadow-xs"
        >
          <Plus className="h-4 w-4" />
          Add Raw Material SKU
        </button>
      </div>

      <DataTable
        data={inventory}
        columns={columns}
        title="Raw Material Storage Ledger"
        searchPlaceholder="Search material name, SKU, rack..."
      />

      {/* Recent Stock Movements Feed */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
          Recent Material Movement Audit Feed
        </h3>
        <div className="space-y-2">
          {stockMovements.slice(0, 5).map((m) => (
            <div
              key={m.id}
              className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-xs"
            >
              <div className="flex items-center gap-2.5">
                {m.quantity > 0 ? (
                  <ArrowUpRight className="h-4 w-4 text-emerald-500 shrink-0" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 text-rose-500 shrink-0" />
                )}
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">{m.itemName}</p>
                  <p className="text-[10px] text-slate-400">{m.type} | Ref: {m.referenceNumber}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`font-bold ${m.quantity > 0 ? "text-emerald-500" : "text-rose-500"}`}>
                  {m.quantity > 0 ? `+${m.quantity}` : m.quantity}
                </span>
                <span className="text-[10px] text-slate-400 block">{m.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Adjust Stock Modal */}
      {selectedItem && (
        <Modal isOpen={!!selectedItem} onClose={() => setSelectedItem(null)} title={`Stock Adjustment for ${selectedItem.name}`} maxWidth="md">
          <form onSubmit={handleAdjustStock} className="space-y-4">
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 text-xs">
              <p className="font-semibold text-slate-900 dark:text-white">Current Stock: {selectedItem.currentStock} {selectedItem.unit}</p>
              <p className="text-slate-400">Rack Location: {selectedItem.rackLocation}</p>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
                Movement Action Type
              </label>
              <select
                value={adjustType}
                onChange={(e) => setAdjustType(e.target.value as StockMovement["type"])}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
              >
                <option value="GRN Receive">GRN Receive (+ Stock In)</option>
                <option value="Production Issue">Issue to Production (- Stock Out)</option>
                <option value="Transfer">Inter-rack Transfer</option>
                <option value="Adjustment">Audit Stock Adjustment</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
                Quantity
              </label>
              <input
                type="number"
                min="1"
                value={adjustQty}
                onChange={(e) => setAdjustQty(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-lg border border-slate-200 dark:border-slate-800 px-4 py-2 text-xs text-slate-600 dark:text-slate-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-blue-600 text-white px-4 py-2 text-xs font-semibold hover:bg-blue-500 shadow-xs"
              >
                Apply Movement
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
