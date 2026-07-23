import React, { useState } from "react";
import { Modal } from "./Modal";
import { QrCode, ScanLine, CheckCircle2, ArrowRight } from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";

interface BarcodeQrScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScanResult?: (code: string) => void;
}

export const BarcodeQrScannerModal: React.FC<BarcodeQrScannerModalProps> = ({
  isOpen,
  onClose,
  onScanResult,
}) => {
  const { machines, inventory, workOrders } = useERPData();
  const [manualCode, setManualCode] = useState("");
  const [scanStatus, setScanStatus] = useState<string | null>(null);

  const presets = [
    { label: "Laser CNC-01 Machine QR", code: "QR-MAC-CNC-01" },
    { label: "European Oak Raw Material Barcode", code: "890123450001" },
    { label: "Work Order WO-2026-001 Traveler Barcode", code: "WO-2026-001" },
  ];

  const handleProcessCode = (code: string) => {
    setScanStatus(`Scanning "${code}"...`);
    setTimeout(() => {
      // Check Machine
      const foundMachine = machines.find((m) => m.qrCodeToken === code || m.code === code);
      if (foundMachine) {
        setScanStatus(`Matched Machine: ${foundMachine.name} (${foundMachine.code})`);
      } else {
        const foundInv = inventory.find((i) => i.barcode === code || i.sku === code);
        if (foundInv) {
          setScanStatus(`Matched SKU: ${foundInv.name} - Rack ${foundInv.rackLocation}`);
        } else {
          const foundWO = workOrders.find((w) => w.workOrderNumber === code);
          if (foundWO) {
            setScanStatus(`Matched Work Order: ${foundWO.workOrderNumber} (${foundWO.productName})`);
          } else {
            setScanStatus(`Code scanned: ${code} (Record acknowledged in ERP system)`);
          }
        }
      }
      if (onScanResult) {
        onScanResult(code);
      }
    }, 600);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Barcode & QR Code Scanner" maxWidth="md">
      <div className="flex flex-col gap-5">
        {/* Visual Simulated Camera Area */}
        <div className="relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-500/40 bg-slate-900 p-8 text-center text-white overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-b from-blue-500/10 via-transparent to-blue-500/10 animate-pulse pointer-events-none" />
          <ScanLine className="h-12 w-12 text-blue-400 animate-bounce mb-3 opacity-90" />
          <p className="text-sm font-semibold text-blue-200">Point Scanner at Barcode / QR Label</p>
          <p className="text-xs text-slate-400 mt-1">
            Simulating live camera feed (Supports 1D Barcode & 2D QR Code)
          </p>
        </div>

        {scanStatus && (
          <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>{scanStatus}</span>
          </div>
        )}

        {/* Quick Demo Preset Trigger Buttons */}
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 block">
            Select Sample QR / Barcode Tag
          </label>
          <div className="flex flex-col gap-2">
            {presets.map((p) => (
              <button
                key={p.code}
                onClick={() => handleProcessCode(p.code)}
                className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-2.5 text-left text-xs hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-950/30 transition group"
              >
                <div className="flex items-center gap-2">
                  <QrCode className="h-4 w-4 text-slate-400 group-hover:text-blue-500" />
                  <div>
                    <p className="font-medium text-slate-800 dark:text-slate-200">{p.label}</p>
                    <p className="text-[10px] text-slate-400 font-mono">{p.code}</p>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-500" />
              </button>
            ))}
          </div>
        </div>

        {/* Manual Code Input */}
        <div className="border-t border-slate-200 dark:border-slate-800 pt-3">
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300 mb-1 block">
            Or Type Barcode / Serial Number Manually
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. 890123450001"
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value)}
              className="flex-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
            />
            <button
              onClick={() => handleProcessCode(manualCode)}
              disabled={!manualCode.trim()}
              className="rounded-lg bg-blue-600 text-white px-4 py-2 text-xs font-medium hover:bg-blue-500 disabled:opacity-50 transition"
            >
              Scan
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
