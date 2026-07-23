import React, { useState } from "react";
import { Cpu, Thermometer, Activity, Zap, QrCode, Wrench, AlertOctagon, CheckCircle } from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";
import { StatusBadge } from "../common/StatusBadge";
import { Modal } from "../common/Modal";
import { Machine } from "../../types";

export const MachinesView: React.FC = () => {
  const { machines, updateMachineStatus } = useERPData();
  const [selectedMachineQr, setSelectedMachineQr] = useState<Machine | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Machine Equipment Register & OEE Telemetry
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time IoT sensors (Temperature, Vibration, Power kW) & OEE Availability, Performance, Quality breakdown.
          </p>
        </div>
      </div>

      {/* Machine Register Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {machines.map((m) => (
          <div
            key={m.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs transition-all hover:shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500 font-mono font-bold text-xs">
                    {m.code}
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-slate-900 dark:text-white">{m.name}</h3>
                    <p className="text-[10px] text-slate-400">{m.section}</p>
                  </div>
                </div>
                <StatusBadge status={m.status} size="sm" />
              </div>

              {/* OEE Efficiency Progress */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 mb-4">
                <div className="flex items-baseline justify-between mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Overall OEE Efficiency
                  </span>
                  <span className="text-sm font-extrabold text-blue-600 dark:text-blue-400">
                    {m.oeePercent}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden mb-2">
                  <div
                    className="h-full bg-blue-600 rounded-full"
                    style={{ width: `${m.oeePercent}%` }}
                  />
                </div>

                <div className="grid grid-cols-3 gap-1 text-[10px] text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-200/60 dark:border-slate-700/60 text-center">
                  <div>
                    <span className="block font-bold text-slate-800 dark:text-slate-200">{m.availabilityPercent}%</span>
                    <span>Availability</span>
                  </div>
                  <div>
                    <span className="block font-bold text-slate-800 dark:text-slate-200">{m.performancePercent}%</span>
                    <span>Performance</span>
                  </div>
                  <div>
                    <span className="block font-bold text-slate-800 dark:text-slate-200">{m.qualityRatePercent}%</span>
                    <span>Quality</span>
                  </div>
                </div>
              </div>

              {/* Sensor Telemetry Badges */}
              <div className="grid grid-cols-2 gap-2 text-xs mb-4">
                <div className="flex items-center gap-2 p-2 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                  <Thermometer className="h-3.5 w-3.5 text-amber-500" />
                  <div>
                    <p className="text-[10px] text-slate-400">Temperature</p>
                    <p className="font-bold text-slate-800 dark:text-slate-200">{m.temperatureCelsius}°C</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-2 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                  <Activity className="h-3.5 w-3.5 text-emerald-500" />
                  <div>
                    <p className="text-[10px] text-slate-400">Vibration</p>
                    <p className="font-bold text-slate-800 dark:text-slate-200">{m.vibrationMms} mm/s</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-2 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                  <Zap className="h-3.5 w-3.5 text-blue-500" />
                  <div>
                    <p className="text-[10px] text-slate-400">Power Draw</p>
                    <p className="font-bold text-slate-800 dark:text-slate-200">{m.powerKw} kW</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-2 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                  <Cpu className="h-3.5 w-3.5 text-purple-500" />
                  <div>
                    <p className="text-[10px] text-slate-400">Spindle RPM</p>
                    <p className="font-bold text-slate-800 dark:text-slate-200">{m.rpm || "N/A"}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Status Control Buttons */}
            <div className="border-t border-slate-200 dark:border-slate-800 pt-3 flex items-center justify-between">
              <button
                onClick={() => setSelectedMachineQr(m)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-500 transition"
              >
                <QrCode className="h-3.5 w-3.5" /> Tag QR
              </button>

              <div className="flex gap-1">
                <button
                  onClick={() => updateMachineStatus(m.id, "Running")}
                  title="Mark Running"
                  className="p-1.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 text-[10px] font-bold"
                >
                  Run
                </button>
                <button
                  onClick={() => updateMachineStatus(m.id, "Idle")}
                  title="Mark Idle"
                  className="p-1.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20 text-[10px] font-bold"
                >
                  Idle
                </button>
                <button
                  onClick={() => updateMachineStatus(m.id, "Breakdown")}
                  title="Report Emergency Breakdown"
                  className="p-1.5 rounded bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 text-[10px] font-bold"
                >
                  Stop
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Machine QR Tag Modal */}
      {selectedMachineQr && (
        <Modal
          isOpen={!!selectedMachineQr}
          onClose={() => setSelectedMachineQr(null)}
          title={`Machine Equipment QR Tag: ${selectedMachineQr.code}`}
          maxWidth="sm"
        >
          <div className="flex flex-col items-center justify-center text-center gap-4 py-4">
            <div className="p-6 bg-white rounded-2xl border-2 border-slate-900 shadow-md">
              <QrCode className="h-32 w-32 text-slate-900" />
            </div>
            <div>
              <p className="font-bold text-sm text-slate-900 dark:text-white">
                {selectedMachineQr.name}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Token: <code className="font-mono bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">{selectedMachineQr.qrCodeToken}</code>
              </p>
            </div>
            <p className="text-[11px] text-slate-400">
              Attach this industrial weatherproof tag directly onto the machine chassis for mobile operator inspection scanning.
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
};
