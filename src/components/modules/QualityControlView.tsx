import React from "react";
import { ClipboardCheck, CheckCircle2, XCircle, AlertCircle, Award } from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";
import { StatusBadge } from "../common/StatusBadge";

export const QualityControlView: React.FC = () => {
  const { qualityRecords = [] } = useERPData();

  const totalInspected = qualityRecords.reduce((acc, i) => acc + (i.inspectedQuantity || 0), 0);
  const totalPassed = qualityRecords.reduce((acc, i) => acc + (i.passedQuantity || 0), 0);
  const fpyRate = totalInspected > 0 ? Math.round((totalPassed / totalInspected) * 100) : 98.4;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Quality Assurance & Non-Conformance (NCR)
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            First Pass Yield (FPY) metrics, dimension inspection checklists, defect classification & signoffs.
          </p>
        </div>
      </div>

      {/* FPY Metric Banner */}
      <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/20 p-5">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-500 text-white font-bold">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Plant Quality Index
            </span>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              First Pass Yield: {fpyRate}%
            </h2>
            <p className="text-xs text-slate-500">World-Class ISO 9001 Benchmark Standard</p>
          </div>
        </div>
      </div>

      {/* QC Logs Table */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
          QC Inspection Audit Records
        </h3>
        <div className="space-y-3">
          {qualityRecords.map((qc) => (
            <div
              key={qc.id}
              className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-xs"
            >
              <div>
                <p className="font-bold text-slate-900 dark:text-white">{qc.qcNumber}</p>
                <p className="text-slate-500">
                  Product: {qc.productName} | Inspector: {qc.inspectorName}
                </p>
              </div>

              <div className="text-right font-mono">
                <p className="font-bold text-slate-800 dark:text-slate-200">
                  Passed: {qc.passedQuantity} / {qc.inspectedQuantity}
                </p>
                {qc.defectType ? (
                  <p className="text-[10px] text-rose-500 font-bold">
                    Defect: {qc.defectType}
                  </p>
                ) : (
                  <p className="text-[10px] text-emerald-500 font-bold">Zero Defects Passed</p>
                )}
              </div>

              <StatusBadge status={qc.status} size="sm" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

