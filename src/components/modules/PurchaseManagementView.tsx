import React, { useState } from "react";
import { ShoppingCart, Plus, Building2, CheckCircle2, Clock, FileText } from "lucide-react";
import { DataTable, Column } from "../common/DataTable";
import { StatusBadge } from "../common/StatusBadge";
import { Modal } from "../common/Modal";
import { useERPData } from "../../context/ERPDataContext";
import { useAuth } from "../../context/AuthContext";
import { PurchaseOrder } from "../../types";

export const PurchaseManagementView: React.FC = () => {
  const { purchaseOrders, suppliers, inventory, addPurchaseOrder } = useERPData();
  const { factory } = useAuth();
  const currencySymbol = factory.currency || "₹";
  const [isNewPoOpen, setIsNewPoOpen] = useState(false);

  const [supplierId, setSupplierId] = useState(suppliers[0]?.id || "");
  const [matId, setMatId] = useState(inventory[0]?.id || "");
  const [qty, setQty] = useState(100);

  const handleCreatePo = (e: React.FormEvent) => {
    e.preventDefault();
    const sup = suppliers.find((s) => s.id === supplierId) || suppliers[0];
    const mat = inventory.find((i) => i.id === matId) || inventory[0];

    const amount = Number(qty) * mat.unitCost;
    const tax = amount * 0.18;

    addPurchaseOrder({
      poNumber: `PO-2026-${Math.floor(100 + Math.random() * 900)}`,
      supplierId: sup.id,
      supplierName: sup.name,
      orderDate: new Date().toISOString().slice(0, 10),
      expectedDeliveryDate: new Date(Date.now() + 86400000 * 7).toISOString().slice(0, 10),
      status: "Issued",
      paymentStatus: "Unpaid",
      items: [
        {
          materialId: mat.id,
          name: mat.name,
          qty: Number(qty),
          unitPrice: mat.unitCost,
          total: amount,
        },
      ],
      subtotal: amount,
      tax: tax,
      grandTotal: amount + tax,
    });

    setIsNewPoOpen(false);
  };

  const columns: Column<PurchaseOrder>[] = [
    {
      key: "poNumber",
      header: "PO #",
      render: (r) => <span className="font-bold font-mono text-blue-600 dark:text-blue-400">{r.poNumber}</span>,
    },
    {
      key: "supplierName",
      header: "Supplier Account",
      render: (r) => (
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">{r.supplierName}</p>
          <p className="text-[10px] text-slate-400">ID: {r.supplierId}</p>
        </div>
      ),
    },
    {
      key: "orderDate",
      header: "PO Issued Date",
    },
    {
      key: "expectedDeliveryDate",
      header: "Expected Delivery",
    },
    {
      key: "grandTotal",
      header: `PO Value (${currencySymbol})`,
      render: (r) => <span className="font-bold">{currencySymbol}{r.grandTotal.toLocaleString()}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (r) => <StatusBadge status={r.status} />,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Purchase Orders & Supplier Procurement
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Raw material requisition, RFQs, Purchase Orders & Goods Receipt Note (GRN) verification.
          </p>
        </div>

        <button
          onClick={() => setIsNewPoOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition shadow-xs"
        >
          <Plus className="h-4 w-4" />
          Issue Purchase Order
        </button>
      </div>

      <DataTable
        data={purchaseOrders}
        columns={columns}
        title="Purchase Orders Registry"
        searchPlaceholder="Search PO #, supplier..."
      />

      {/* New PO Modal */}
      <Modal isOpen={isNewPoOpen} onClose={() => setIsNewPoOpen(false)} title="Issue New Purchase Order" maxWidth="md">
        <form onSubmit={handleCreatePo} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
              Supplier Vendor Account
            </label>
            <select
              value={supplierId}
              onChange={(e) => setSupplierId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            >
              {suppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.category})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
              Raw Material SKU
            </label>
            <select
              value={matId}
              onChange={(e) => setMatId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            >
              {inventory.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.name} (${i.unitCost}/{i.unit})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
              Quantity
            </label>
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={() => setIsNewPoOpen(false)}
              className="rounded-lg border border-slate-200 dark:border-slate-800 px-4 py-2 text-xs text-slate-600 dark:text-slate-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 text-white px-4 py-2 text-xs font-semibold hover:bg-blue-500 shadow-xs"
            >
              Dispatch PO & Calculate GST
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
