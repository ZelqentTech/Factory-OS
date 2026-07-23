import React from "react";
import { Truck, PackageCheck, FileText, CheckCircle2 } from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";
import { StatusBadge } from "../common/StatusBadge";

export const DispatchView: React.FC = () => {
  const { shipments } = useERPData();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Dispatch, Packing & Logistics Fleet
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Outbound packing slips, freight vehicle tracking & electronic Proof of Delivery (POD) signatures.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {shipments.map((s) => (
          <div
            key={s.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs"
          >
            <div className="flex items-center justify-between mb-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-blue-500" />
                <div>
                  <h3 className="font-bold text-xs text-slate-900 dark:text-white">{s.dispatchNumber}</h3>
                  <p className="text-[10px] text-slate-400">Order Ref: {s.orderNumber}</p>
                </div>
              </div>
              <StatusBadge status={s.status} size="sm" />
            </div>

            <div className="space-y-1 text-xs text-slate-600 dark:text-slate-400 mb-4">
              <p><strong className="text-slate-800 dark:text-slate-200">Customer:</strong> {s.customerName}</p>
              <p><strong className="text-slate-800 dark:text-slate-200">Carrier:</strong> {s.carrierName} ({s.vehicleNumber})</p>
              <p><strong className="text-slate-800 dark:text-slate-200">Tracking Code:</strong> <span className="font-mono">{s.trackingNumber}</span></p>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-[11px] flex justify-between items-center">
              <span>Dispatched: {s.dispatchDate}</span>
              <span className="font-bold text-blue-500">Driver: {s.driverName}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
