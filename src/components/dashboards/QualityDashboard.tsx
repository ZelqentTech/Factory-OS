import React, { useState } from "react";
import {
  ClipboardCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileCheck,
  Plus,
  ShieldCheck,
  Search,
} from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";
import { KpiCard } from "../common/KpiCard";
import { StatusBadge } from "../common/StatusBadge";
import { Modal } from "../common/Modal";

interface QualityDashboardProps {
  onNavigateModule: (moduleKey: string) => void;
}

export const QualityDashboard: React.FC<QualityDashboardProps> = ({
  onNavigateModule,
}) => {
  const { qualityRecords = [], addQualityRecord, workOrders = [] } = useERPData();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedWoId, setSelectedWoId] = useState(workOrders[0]?.id || "");
  const [sampleSize, setSampleSize] = useState(50);
  const [passedCount, setPassedCount] = useState(48);
  const [failedCount, setFailedCount] = useState(2);
  const [defectCat, setDefectCat] = useState("Surface Scratch");

  const totalInspected = qualityRecords.reduce((a, q) => a + q.inspectedQuantity, 0);
  const totalPassed = qualityRecords.reduce((a, q) => a + q.passedQuantity, 0);
  const ftpr = Math.round((totalPassed / (totalInspected || 1)) * 100);

  const handleAddInspection = (e: React.FormEvent) => {
    e.preventDefault();
    const wo = workOrders.find((w) => w.id === selectedWoId) || workOrders[0];

    addQualityRecord({
      batchNumber: `BATCH-2026-${Math.floor(100 + Math.random() * 900)}`,
      workOrderId: wo.id,
      productId: wo.productId,
      productName: wo.productName,
      inspectorId: "USR-08",
      inspectorName: "Sanjay Patel",
      inspectionDate: new Date().toISOString().slice(0, 10),
      inspectedQuantity: Number(sampleSize),
      passedQuantity: Number(passedCount),
      failedQuantity: Number(failedCount),
      defectCategory: Number(failedCount) > 0 ? (defectCat as any) : "None",
      status: Number(failedCount) === 0 ? "Passed" : "Quarantined",
      comments: "Quality inspection routine completed on assembly line batch.",
    });

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-gradient-to-r from-emerald-900 via-slate-900 to-teal-950 p-6 text-white shadow-xl">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300 border border-emerald-500/30">
            <ClipboardCheck className="h-3.5 w-3.5 text-emerald-400" />
            Quality Control & ISO Assurance Terminal
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight">Quality Inspection Center</h1>
          <p className="text-xs text-emerald-100 mt-1">
            First-time pass rates, batch hold quarantine, CMM tolerance audits & defect logs.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition shadow-md"
          >
            <Plus className="h-4 w-4" />
            Log Batch Inspection
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="First-Time Pass Rate (FTPR)"
          value={`${ftpr}%`}
          change="+2.1% ISO Target"
          isPositive={true}
          icon={CheckCircle2}
          iconColor="text-emerald-500"
          subtitle="Quality Assurance Benchmark"
        />

        <KpiCard
          title="Total Units Audited"
          value={totalInspected.toLocaleString()}
          change="Sampling standard ISO 2859"
          isPositive={true}
          icon={FileCheck}
          iconColor="text-blue-500"
          subtitle={`${qualityRecords.length} Inspection Batches`}
        />

        <KpiCard
          title="Quarantined Batches"
          value={qualityRecords.filter((q) => q.status === "Quarantined").length}
          change="Requires NCR Disposition"
          isPositive={false}
          icon={XCircle}
          iconColor="text-rose-500"
          subtitle="Non-Conformance Hold"
        />

        <KpiCard
          title="Defect Rate Index"
          value={`${100 - ftpr}%`}
          change="Within 3% Tolerance Cap"
          isPositive={100 - ftpr <= 3}
          icon={AlertTriangle}
          iconColor="text-amber-500"
          subtitle="Plant Scrap & Rework"
        />
      </div>

      {/* Recent Quality Inspection Records */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Batch Quality Audits & Inspection Log</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-3">Batch Code</th>
                <th className="p-3">Product Name</th>
                <th className="p-3">Inspector</th>
                <th className="p-3">Sample Size</th>
                <th className="p-3">Passed / Failed</th>
                <th className="p-3">Defect Reason</th>
                <th className="p-3 text-right">Pass Rate</th>
                <th className="p-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {qualityRecords.map((q) => {
                const passRate = Math.round((q.passedQuantity / (q.inspectedQuantity || 1)) * 100);
                return (
                  <tr key={q.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-mono font-bold text-blue-500">{q.batchNumber}</td>
                    <td className="p-3 font-bold text-slate-900 dark:text-white">{q.productName}</td>
                    <td className="p-3 text-slate-600 dark:text-slate-300">{q.inspectorName}</td>
                    <td className="p-3">{q.inspectedQuantity} pcs</td>
                    <td className="p-3 font-semibold">
                      <span className="text-emerald-500">{q.passedQuantity} ✓</span> / <span className="text-rose-500">{q.failedQuantity} ✗</span>
                    </td>
                    <td className="p-3 text-slate-500">{q.defectCategory}</td>
                    <td className="p-3 text-right font-extrabold text-emerald-600 dark:text-emerald-400">{passRate}%</td>
                    <td className="p-3 text-center">
                      <StatusBadge status={q.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Quality Inspection Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Log Quality Batch Inspection" maxWidth="md">
        <form onSubmit={handleAddInspection} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              Select Batch Work Order
            </label>
            <select
              value={selectedWoId}
              onChange={(e) => setSelectedWoId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            >
              {workOrders.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.woNumber} - {w.productName}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Sample Size
              </label>
              <input
                type="number"
                required
                value={sampleSize}
                onChange={(e) => setSampleSize(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white font-bold"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Passed Units
              </label>
              <input
                type="number"
                required
                value={passedCount}
                onChange={(e) => setPassedCount(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-emerald-500 font-bold"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Failed Units
              </label>
              <input
                type="number"
                required
                value={failedCount}
                onChange={(e) => setFailedCount(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-rose-500 font-bold"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              Defect Category (if failed)
            </label>
            <select
              value={defectCat}
              onChange={(e) => setDefectCat(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            >
              <option value="Surface Scratch">Surface Scratch</option>
              <option value="Dimensional Tolerance">Dimensional Tolerance</option>
              <option value="Assembly Loose">Assembly Loose</option>
              <option value="Paint Defect">Paint Defect</option>
              <option value="Material Flaw">Material Flaw</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="rounded-lg border border-slate-200 dark:border-slate-800 px-4 py-2 text-xs text-slate-600 dark:text-slate-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-emerald-600 text-white px-4 py-2 text-xs font-semibold hover:bg-emerald-500"
            >
              Record Quality Result
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
