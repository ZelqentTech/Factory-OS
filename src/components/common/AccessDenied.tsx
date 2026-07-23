import React from "react";
import { ShieldAlert, Lock, UserCheck, ArrowLeft, KeyRound } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { MODULE_PERMISSIONS } from "../../config/rbac";

interface AccessDeniedProps {
  moduleKey: string;
  onNavigateHome: () => void;
}

export const AccessDenied: React.FC<AccessDeniedProps> = ({
  moduleKey,
  onNavigateHome,
}) => {
  const { currentUser, switchRole, allUsers } = useAuth();
  const moduleInfo = MODULE_PERMISSIONS[moduleKey];

  return (
    <div id="access-denied-container" className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-xl w-full rounded-2xl border border-rose-500/30 bg-white dark:bg-slate-900 p-8 shadow-2xl space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-500 border border-rose-500/20">
          <ShieldAlert className="h-8 w-8 animate-pulse" />
        </div>

        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/10 px-3 py-1 text-xs font-bold text-rose-600 dark:text-rose-400 border border-rose-500/20 mb-3">
            <Lock className="h-3.5 w-3.5" />
            RBAC Access Control Policy
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Access Restricted to {moduleInfo?.moduleName || moduleKey}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
            Your current role <strong className="text-blue-600 dark:text-blue-400 font-bold">{currentUser.role}</strong> does not have security clearance for this module.
            This area requires administrative or role-specific financial / managerial credentials.
          </p>
        </div>

        {/* Required Roles Box */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 text-left space-y-2 text-xs">
          <div className="flex items-center justify-between text-slate-700 dark:text-slate-300 font-semibold">
            <span className="flex items-center gap-1.5">
              <KeyRound className="h-4 w-4 text-amber-500" />
              Authorized Roles for this Module:
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {moduleInfo?.allowedRoles.map((role) => (
              <span
                key={role}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium ${
                  currentUser.role === role
                    ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold"
                    : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                }`}
              >
                {role}
              </span>
            ))}
          </div>
        </div>

        {/* Quick Demo Role Switching Options */}
        <div className="border-t border-slate-200 dark:border-slate-800 pt-5 space-y-3">
          <p className="text-xs text-slate-400 font-medium">
            Test RBAC Permission Elevation (Demo Mode):
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {allUsers
              .filter((u) => moduleInfo?.allowedRoles.includes(u.role))
              .slice(0, 3)
              .map((u) => (
                <button
                  key={u.id}
                  onClick={() => switchRole(u.role)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-50/50 dark:bg-blue-950/40 px-3 py-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-100 transition"
                >
                  <UserCheck className="h-3.5 w-3.5" />
                  Switch to {u.role} ({u.name.split(" ")[0]})
                </button>
              ))}
          </div>

          <div className="pt-2">
            <button
              onClick={onNavigateHome}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 px-5 py-2.5 text-xs font-bold hover:opacity-90 transition shadow-md"
            >
              <ArrowLeft className="h-4 w-4" />
              Return to My Role Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
