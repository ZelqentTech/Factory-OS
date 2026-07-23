import React from "react";
import { Boxes, PackageCheck, Truck, CheckCircle2 } from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";
import { useAuth } from "../../context/AuthContext";
import { StatusBadge } from "../common/StatusBadge";

export const FinishedGoodsView: React.FC = () => {
  const { boms, orders } = useERPData();
  const { factory } = useAuth();
  const currencySymbol = factory.currency || "₹";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Finished Goods Warehouse Staging Area
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Stock ready for customer delivery dispatch, quality signoff tags & reserved allocations.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {boms.map((b) => (
          <div
            key={b.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs"
          >
            <div className="flex items-center gap-3 mb-4">
              {b.image ? (
                <img src={b.image} alt={b.productName} className="h-12 w-12 rounded-lg object-cover border border-slate-200 dark:border-slate-700" />
              ) : (
                <div className="h-12 w-12 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center font-bold">
                  <Boxes className="h-6 w-6" />
                </div>
              )}
              <div>
                <h3 className="font-bold text-xs text-slate-900 dark:text-white">{b.productName}</h3>
                <p className="text-[10px] text-slate-400">SKU: {b.sku}</p>
              </div>
            </div>

            <div className="space-y-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-xs mb-4">
              <div className="flex justify-between">
                <span className="text-slate-500">Physical Stock Staged</span>
                <span className="font-bold text-slate-900 dark:text-white">120 Pcs</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Reserved for Orders</span>
                <span className="font-bold text-blue-500">85 Pcs</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-slate-700">
                <span className="text-slate-500 font-semibold">Available for Delivery</span>
                <span className="font-bold text-emerald-500">35 Pcs</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Unit Price: {currencySymbol}{b.sellingPrice}</span>
              <span className="inline-flex items-center gap-1 text-emerald-500 font-semibold">
                <CheckCircle2 className="h-3.5 w-3.5" /> Quality Passed
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
