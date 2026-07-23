import React, { useState } from "react";
import {
  FileText,
  Plus,
  LayoutGrid,
  List,
  Clock,
  Printer,
  ChevronRight,
  User,
  CheckCircle2,
} from "lucide-react";
import { DataTable, Column } from "../common/DataTable";
import { StatusBadge } from "../common/StatusBadge";
import { Drawer } from "../common/Drawer";
import { Modal } from "../common/Modal";
import { useERPData } from "../../context/ERPDataContext";
import { SalesOrder, OrderPriority, OrderStatus } from "../../types";
import { useAuth } from "../../context/AuthContext";

interface OrdersViewProps {
  onOpenPrintModal: (docType: "Invoice" | "WorkOrder", data: any) => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({ onOpenPrintModal }) => {
  const { orders, customers, boms, addOrder, updateOrderStatus } = useERPData();
  const { factory } = useAuth();
  const currencySymbol = factory.currency || "₹";
  const [viewMode, setViewMode] = useState<"table" | "kanban">("table");
  const [selectedOrder, setSelectedOrder] = useState<SalesOrder | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // New Order Form state
  const [customerId, setCustomerId] = useState(customers[0]?.id || "");
  const [priority, setPriority] = useState<OrderPriority>("Normal");
  const [selectedProductId, setSelectedProductId] = useState(boms[0]?.productId || "");
  const [qty, setQty] = useState(10);
  const [unitPrice, setUnitPrice] = useState(boms[0]?.sellingPrice || 500);

  const statuses: OrderStatus[] = [
    "New",
    "Planning",
    "Production",
    "Quality",
    "Ready",
    "Dispatched",
    "Delivered",
  ];

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const cust = customers.find((c) => c.id === customerId) || customers[0];
    const prod = boms.find((b) => b.productId === selectedProductId) || boms[0];

    const itemTotal = Number(qty) * Number(unitPrice);
    const tax = itemTotal * 0.18; // 18% GST
    const grandTotal = itemTotal + tax;

    addOrder({
      customerId: cust.id,
      customerName: cust.companyName,
      customerEmail: cust.email,
      priority,
      status: "New",
      orderDate: new Date().toISOString().slice(0, 10),
      expectedDeliveryDate: new Date(Date.now() + 86400000 * 14).toISOString().slice(0, 10),
      items: [
        {
          id: `OI-${Date.now()}`,
          productId: prod.productId,
          productName: prod.productName,
          sku: prod.sku,
          quantity: Number(qty),
          unitPrice: Number(unitPrice),
          totalAmount: itemTotal,
        },
      ],
      subtotal: itemTotal,
      taxAmount: tax,
      grandTotal,
      notes: "Standard Factory Delivery Contract",
    });

    setIsCreateModalOpen(false);
  };

  const columns: Column<SalesOrder>[] = [
    {
      key: "orderNumber",
      header: "Order #",
      render: (r) => (
        <button
          onClick={() => setSelectedOrder(r)}
          className="font-bold text-blue-600 dark:text-blue-400 hover:underline text-left"
        >
          {r.orderNumber}
        </button>
      ),
    },
    {
      key: "customerName",
      header: "Customer",
      render: (r) => (
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">{r.customerName}</p>
          <p className="text-[10px] text-slate-400">{r.customerEmail}</p>
        </div>
      ),
    },
    {
      key: "orderDate",
      header: "Order Date",
    },
    {
      key: "expectedDeliveryDate",
      header: "Delivery Due",
    },
    {
      key: "grandTotal",
      header: `Total Value (${currencySymbol})`,
      render: (r) => <span className="font-bold">{currencySymbol}{r.grandTotal.toLocaleString()}</span>,
    },
    {
      key: "progressPercent",
      header: "Fulfillment",
      render: (r) => (
        <div className="w-24">
          <div className="flex justify-between text-[10px] text-slate-500 mb-0.5">
            <span>{r.progressPercent}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all"
              style={{ width: `${r.progressPercent}%` }}
            />
          </div>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (r) => <StatusBadge status={r.status} />,
    },
    {
      key: "actions",
      header: "Actions",
      sortable: false,
      render: (r) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => onOpenPrintModal("Invoice", r)}
            title="Generate Tax Invoice PDF"
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition"
          >
            <Printer className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setSelectedOrder(r)}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* View Header Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Sales & Customer Orders
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Fulfillment status, customer invoicing, order timelines & production assignment.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Toggle */}
          <div className="flex rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 p-1">
            <button
              onClick={() => setViewMode("table")}
              className={`p-1.5 rounded-md text-xs font-medium transition ${
                viewMode === "table"
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs"
                  : "text-slate-500"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("kanban")}
              className={`p-1.5 rounded-md text-xs font-medium transition ${
                viewMode === "kanban"
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs"
                  : "text-slate-500"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition shadow-xs"
          >
            <Plus className="h-4 w-4" />
            New Sales Order
          </button>
        </div>
      </div>

      {/* Main View Area */}
      {viewMode === "table" ? (
        <DataTable
          data={orders}
          columns={columns}
          title="All Customer Orders Directory"
          searchPlaceholder="Search order #, customer name..."
        />
      ) : (
        /* Drag-and-Drop Kanban Board View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto pb-4">
          {statuses.map((st) => {
            const list = orders.filter((o) => o.status === st);
            return (
              <div
                key={st}
                className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/60 p-3"
              >
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {st}
                  </span>
                  <span className="rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 text-[10px] font-bold">
                    {list.length}
                  </span>
                </div>

                <div className="flex-1 space-y-3 min-h-[300px]">
                  {list.map((o) => (
                    <div
                      key={o.id}
                      onClick={() => setSelectedOrder(o)}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-3.5 shadow-xs cursor-pointer hover:border-blue-500 transition"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-bold text-xs text-blue-600 dark:text-blue-400">
                          {o.orderNumber}
                        </span>
                        <StatusBadge status={o.priority} size="sm" />
                      </div>

                      <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                        {o.customerName}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                        Val: {currencySymbol}{o.grandTotal.toLocaleString()}
                      </p>

                      <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-[10px] text-slate-400">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {o.expectedDeliveryDate}
                        </span>
                        <span className="font-semibold text-slate-600 dark:text-slate-300">
                          {o.progressPercent}% Done
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Order Details Drawer */}
      {selectedOrder && (
        <Drawer
          isOpen={!!selectedOrder}
          onClose={() => setSelectedOrder(null)}
          title={`Order ${selectedOrder.orderNumber}`}
          subtitle={`Customer: ${selectedOrder.customerName}`}
        >
          <div className="space-y-6">
            {/* Status Selector */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-2">
                Order Lifecycle Stage
              </label>
              <div className="flex flex-wrap gap-1.5">
                {statuses.map((st) => (
                  <button
                    key={st}
                    onClick={() => {
                      updateOrderStatus(selectedOrder.id, st);
                      setSelectedOrder({ ...selectedOrder, status: st });
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition ${
                      selectedOrder.status === st
                        ? "bg-blue-600 text-white font-bold"
                        : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Itemized Line Items */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Ordered Products
              </h4>
              <div className="space-y-2">
                {selectedOrder.items.map((it) => (
                  <div
                    key={it.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {it.productName}
                      </p>
                      <p className="text-[10px] text-slate-400">SKU: {it.sku}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-slate-800 dark:text-slate-200">
                        {it.quantity} Pcs @ {currencySymbol}{it.unitPrice}
                      </p>
                      <p className="text-[11px] font-bold text-blue-500">
                        {currencySymbol}{it.totalAmount.toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Financial Summary */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-xs space-y-2">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Subtotal</span>
                <span>{currencySymbol}{selectedOrder.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Tax (GST 18%)</span>
                <span>{currencySymbol}{selectedOrder.taxAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-slate-900 dark:text-white border-t border-slate-200 dark:border-slate-700 pt-2">
                <span>Grand Total</span>
                <span>{currencySymbol}{selectedOrder.grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => onOpenPrintModal("Invoice", selectedOrder)}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 text-white py-2.5 text-xs font-semibold hover:bg-blue-500 transition shadow-xs"
            >
              <Printer className="h-4 w-4" />
              Print Official Tax Invoice PDF
            </button>
          </div>
        </Drawer>
      )}

      {/* Create Order Modal */}
      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Create New Sales Order" maxWidth="md">
        <form onSubmit={handleCreateOrder} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
              Customer Account
            </label>
            <select
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            >
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.companyName} ({c.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
              Select Product (BOM Catalog)
            </label>
            <select
              value={selectedProductId}
              onChange={(e) => {
                setSelectedProductId(e.target.value);
                const p = boms.find((b) => b.productId === e.target.value);
                if (p) setUnitPrice(p.sellingPrice);
              }}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            >
              {boms.map((b) => (
                <option key={b.productId} value={b.productId}>
                  {b.productName} (${b.sellingPrice}/unit)
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
                Quantity (Pcs)
              </label>
              <input
                type="number"
                min="1"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
                Unit Price ($)
              </label>
              <input
                type="number"
                min="1"
                value={unitPrice}
                onChange={(e) => setUnitPrice(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
              Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as OrderPriority)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            >
              <option value="Low">Low Priority</option>
              <option value="Normal">Normal Priority</option>
              <option value="High">High Priority</option>
              <option value="Urgent">Urgent Priority</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={() => setIsCreateModalOpen(false)}
              className="rounded-lg border border-slate-200 dark:border-slate-800 px-4 py-2 text-xs text-slate-600 dark:text-slate-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 text-white px-4 py-2 text-xs font-semibold hover:bg-blue-500 shadow-xs"
            >
              Create Order & Calculate Tax
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
