import React, { useState } from "react";
import {
  Cpu,
  ShoppingCart,
  DollarSign,
  Package,
  TrendingUp,
  Clock,
  Layers,
  Wrench,
  ArrowRight,
  Plus,
  Play,
  FileText,
  ShieldCheck,
  Building,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { KpiCard } from "../common/KpiCard";
import { StatusBadge } from "../common/StatusBadge";
import { useERPData } from "../../context/ERPDataContext";
import { useAuth } from "../../context/AuthContext";
import { Modal } from "../common/Modal";

interface ExecutiveDashboardProps {
  onNavigateModule: (moduleKey: string) => void;
  onOpenPrintModal: (docType: "Invoice" | "WorkOrder", data: any) => void;
}

export const ExecutiveDashboard: React.FC<ExecutiveDashboardProps> = ({
  onNavigateModule,
  onOpenPrintModal,
}) => {
  const {
    orders = [],
    machines = [],
    inventory = [],
    workOrders = [],
    transactions = [],
    auditLogs = [],
    createWorkOrder,
    boms = [],
  } = useERPData();
  const { factory } = useAuth();
  const currencySymbol = factory.currency || "₹";

  const [isNewWoModalOpen, setIsNewWoModalOpen] = useState(false);
  const [newWoProductId, setNewWoProductId] = useState(boms[0]?.productId || "");
  const [newWoQty, setNewWoQty] = useState(50);
  const [newWoMachineId, setNewWoMachineId] = useState(machines[0]?.id || "");

  // Key KPI Calculations
  const totalRevenue = transactions
    .filter((t) => t.type === "Income")
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const netProfit = totalRevenue - totalExpense;

  const runningMachinesCount = machines.filter((m) => m.status === "Running").length;
  const avgOee = Math.round(
    machines.reduce((acc, m) => acc + m.oeePercent, 0) / (machines.length || 1)
  );

  const pendingOrdersCount = orders.filter((o) =>
    ["New", "Planning", "Production"].includes(o.status)
  ).length;

  const lowStockItems = inventory.filter((i) => i.availableStock <= i.reorderLevel);

  // Revenue vs Expense Trend Chart Data
  const financialTrend = [
    { month: "Jan", Revenue: 62000, Expense: 34000 },
    { month: "Feb", Revenue: 78000, Expense: 41000 },
    { month: "Mar", Revenue: 85000, Expense: 45000 },
    { month: "Apr", Revenue: 92000, Expense: 48000 },
    { month: "May", Revenue: 88000, Expense: 46000 },
    { month: "Jun", Revenue: 104000, Expense: 52000 },
    { month: "Jul", Revenue: 115000, Expense: 58000 },
  ];

  const handleCreateWo = (e: React.FormEvent) => {
    e.preventDefault();
    const selProd = boms.find((b) => b.productId === newWoProductId) || boms[0];
    const selMac = machines.find((m) => m.id === newWoMachineId) || machines[0];

    createWorkOrder({
      productId: selProd.productId,
      productName: selProd.productName,
      sku: selProd.sku,
      targetQuantity: Number(newWoQty),
      completedQuantity: 0,
      rejectedQuantity: 0,
      machineId: selMac.id,
      machineName: selMac.name,
      operatorId: "USR-09",
      operatorName: "Carlos Rodriguez",
      startDate: new Date().toISOString().slice(0, 10),
      targetCompletionDate: new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10),
      status: "In Production",
      priority: "Normal",
    });

    setIsNewWoModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 p-6 text-white shadow-xl">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-300 border border-blue-500/30">
            <ShieldCheck className="h-3.5 w-3.5 text-blue-400" />
            Executive & Ownership Suite Dashboard
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight">Factory Command Center</h1>
          <p className="text-xs text-slate-300 mt-1">
            Plant financials, overall OEE performance, sales order pipeline & inventory alerts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsNewWoModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-lg hover:bg-blue-500 transition"
          >
            <Plus className="h-4 w-4" />
            Launch Work Order
          </button>
          <button
            onClick={() => onNavigateModule("analytics")}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-800 border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700 transition"
          >
            <TrendingUp className="h-4 w-4 text-blue-400" />
            Full Analytics
          </button>
        </div>
      </div>

      {/* Primary Executive KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="Total Plant Revenue"
          value={`${currencySymbol}${totalRevenue.toLocaleString()}`}
          change="+18.4% vs last month"
          isPositive={true}
          icon={DollarSign}
          iconColor="text-emerald-500"
          subtitle={`Net Profit: ${currencySymbol}${netProfit.toLocaleString()}`}
        />

        <KpiCard
          title="Overall Plant OEE"
          value={`${avgOee}%`}
          change="+3.2% optimization"
          isPositive={true}
          icon={Cpu}
          iconColor="text-blue-500"
          subtitle={`${runningMachinesCount} / ${machines.length} Machines Active`}
        />

        <KpiCard
          title="Active Sales Orders"
          value={pendingOrdersCount}
          change="12 awaiting dispatch"
          isPositive={true}
          icon={ShoppingCart}
          iconColor="text-purple-500"
          subtitle={`Total Orders: ${orders.length}`}
        />

        <KpiCard
          title="Low Stock Raw Items"
          value={lowStockItems.length}
          change={lowStockItems.length > 0 ? "Requires RFQ order" : "Optimal Levels"}
          isPositive={lowStockItems.length === 0}
          icon={Package}
          iconColor="text-amber-500"
          subtitle="Material Reorder Triggers"
        />
      </div>

      {/* Financial Chart & Machine OEE Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Factory Cash Flow & Financial Growth ({currencySymbol})
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Monthly Income vs Operating Expenses</p>
            </div>
            <button
              onClick={() => onNavigateModule("accounting")}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              Ledger <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={financialTrend}>
                <defs>
                  <linearGradient id="execRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="execExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#334155",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Area type="monotone" dataKey="Revenue" stroke="#10b981" fillOpacity={1} fill="url(#execRevenue)" />
                <Area type="monotone" dataKey="Expense" stroke="#f43f5e" fillOpacity={1} fill="url(#execExpense)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Machine Telemetry Quick Status */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Shop Floor Line Status</h3>
            <button
              onClick={() => onNavigateModule("machines")}
              className="text-xs text-blue-500 font-semibold hover:underline"
            >
              View All
            </button>
          </div>

          <div className="space-y-3">
            {machines.slice(0, 5).map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-xs"
              >
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{m.name}</p>
                  <p className="text-[10px] text-slate-400">{m.code} • OEE: {m.oeePercent}%</p>
                </div>
                <StatusBadge status={m.status} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* New Work Order Modal */}
      <Modal isOpen={isNewWoModalOpen} onClose={() => setIsNewWoModalOpen(false)} title="Quick Launch Work Order" maxWidth="md">
        <form onSubmit={handleCreateWo} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              Select Product BOM Recipe
            </label>
            <select
              value={newWoProductId}
              onChange={(e) => setNewWoProductId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            >
              {boms.map((b) => (
                <option key={b.id} value={b.productId}>
                  {b.productName} ({b.sku})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Target Units
              </label>
              <input
                type="number"
                required
                min={1}
                value={newWoQty}
                onChange={(e) => setNewWoQty(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Assign Machine
              </label>
              <select
                value={newWoMachineId}
                onChange={(e) => setNewWoMachineId(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
              >
                {machines.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.status})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={() => setIsNewWoModalOpen(false)}
              className="rounded-lg border border-slate-200 dark:border-slate-800 px-4 py-2 text-xs text-slate-600 dark:text-slate-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 text-white px-4 py-2 text-xs font-semibold hover:bg-blue-500"
            >
              Dispatch Work Order
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
