import React from "react";
import {
  ShoppingCart,
  Users,
  DollarSign,
  FileText,
  Truck,
  TrendingUp,
  Plus,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";
import { useAuth } from "../../context/AuthContext";
import { KpiCard } from "../common/KpiCard";
import { StatusBadge } from "../common/StatusBadge";

interface SalesDashboardProps {
  onNavigateModule: (moduleKey: string) => void;
}

export const SalesDashboard: React.FC<SalesDashboardProps> = ({
  onNavigateModule,
}) => {
  const { orders = [], customers = [] } = useERPData();
  const { factory } = useAuth();
  const currencySymbol = factory.currency || "₹";

  const totalSalesVal = orders.reduce((acc, o) => acc + o.grandTotal, 0);
  const pendingOrders = orders.filter((o) =>
    ["New", "Planning", "Production", "Quality"].includes(o.status)
  );
  const totalReceivables = customers.reduce(
    (acc, c) => acc + c.outstandingBalance,
    0
  );

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-gradient-to-r from-purple-900 via-slate-900 to-indigo-950 p-6 text-white shadow-xl">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/20 px-3 py-1 text-xs font-semibold text-purple-300 border border-purple-500/30">
            <ShoppingCart className="h-3.5 w-3.5 text-purple-400" />
            Commercial & Sales CRM Portal
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight">Sales & Order Fulfillment</h1>
          <p className="text-xs text-purple-200 mt-1">
            Order pipeline, customer credit exposure, quote status & delivery tracking.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigateModule("orders")}
            className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2 text-xs font-semibold text-white hover:bg-purple-500 transition shadow-md"
          >
            <Plus className="h-4 w-4" />
            Create Sales Order
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="Sales Pipeline Total"
          value={`${currencySymbol}${totalSalesVal.toLocaleString()}`}
          change="+14.2% YoY"
          isPositive={true}
          icon={DollarSign}
          iconColor="text-emerald-500"
          subtitle={`${orders.length} Total Client Orders`}
        />

        <KpiCard
          title="In-Production Orders"
          value={pendingOrders.length}
          change="Factory floor processing"
          isPositive={true}
          icon={ShoppingCart}
          iconColor="text-purple-500"
          subtitle="Fulfillment Pipeline"
        />

        <KpiCard
          title="Accounts Receivable"
          value={`${currencySymbol}${totalReceivables.toLocaleString()}`}
          change="15 days avg DSO"
          isPositive={true}
          icon={Users}
          iconColor="text-blue-500"
          subtitle="Client Credit Exposure"
        />

        <KpiCard
          title="Active Accounts"
          value={customers.length}
          change="Key B2B Distributors"
          isPositive={true}
          icon={Users}
          iconColor="text-amber-500"
          subtitle="Customer Directory"
        />
      </div>

      {/* Active Orders Stream */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Active Commercial Sales Orders</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Order progress and target dispatch dates.</p>
          </div>
          <button
            onClick={() => onNavigateModule("orders")}
            className="text-xs font-semibold text-purple-500 hover:underline flex items-center gap-1"
          >
            All Sales Orders <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="space-y-2">
          {orders.map((o) => (
            <div
              key={o.id}
              className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-xs"
            >
              <div>
                <span className="font-mono font-bold text-purple-600 dark:text-purple-400">{o.orderNumber}</span>
                <p className="font-bold text-slate-900 dark:text-white mt-0.5">{o.customerName}</p>
                <p className="text-[10px] text-slate-400">Expected Delivery: {o.expectedDeliveryDate}</p>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="font-extrabold text-slate-900 dark:text-white">${o.grandTotal.toLocaleString()}</p>
                  <p className="text-[10px] text-slate-400">{o.items.length} Line Items</p>
                </div>
                <StatusBadge status={o.status} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
