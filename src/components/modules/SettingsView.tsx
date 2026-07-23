import React, { useState } from "react";
import { Settings, Shield, Building2, Key, Users, Check, Lock } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { UserRole } from "../../types";

export const SettingsView: React.FC = () => {
  const { factory, currentUser, rolePermissions } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>("Machine Operator");

  const rolesList: UserRole[] = [
    "Super Admin",
    "Factory Owner",
    "General Manager",
    "Production Manager",
    "Warehouse Manager",
    "Purchase Manager",
    "Sales Manager",
    "Quality Inspector",
    "Machine Operator",
    "Maintenance Engineer",
    "HR Manager",
    "Accountant",
    "Dispatch Manager",
    "Supplier",
    "Customer Portal",
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Plant Settings & Role-Based Access Control (RBAC)
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Factory profile configuration, Tax GST registration & granular role permissions matrix.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Plant Metadata Panel */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Building2 className="h-4 w-4 text-blue-500" /> Plant Registration Metadata
          </h3>

          <div>
            <label className="text-xs text-slate-500 block mb-1">Factory Legal Entity</label>
            <input
              type="text"
              readOnly
              value={factory.name}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white font-semibold"
            />
          </div>

          <div>
            <label className="text-xs text-slate-500 block mb-1">GST Tax Identification Number</label>
            <input
              type="text"
              readOnly
              value={factory.taxId}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white font-mono"
            />
          </div>

          <div>
            <label className="text-xs text-slate-500 block mb-1">Plant Location Address</label>
            <textarea
              readOnly
              rows={2}
              value={factory.address}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 p-2.5 text-xs text-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* RBAC Permission Matrix Manager */}
        <div className="lg:col-span-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Shield className="h-4 w-4 text-purple-500" />
              Enterprise RBAC Capability Matrix
            </h3>
            <span className="text-[10px] bg-purple-500/10 text-purple-600 dark:text-purple-400 font-bold px-2 py-0.5 rounded">
              Granular Security Policy
            </span>
          </div>

          {/* Role selector chips */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {rolesList.map((r) => (
              <button
                key={r}
                onClick={() => setSelectedRole(r)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                  selectedRole === r
                    ? "bg-blue-600 text-white font-bold"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200"
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          {/* Role Capabilities Granted */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2">
              Granted Module Capabilities for <span className="text-blue-500">{selectedRole}</span>:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(rolePermissions[selectedRole] || []).map((perm, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>{perm}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
