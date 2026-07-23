import React from "react";
import {
  Users,
  DollarSign,
  UserCheck,
  TrendingUp,
  FileText,
  Clock,
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";
import { useAuth } from "../../context/AuthContext";
import { KpiCard } from "../common/KpiCard";

interface HRFinanceDashboardProps {
  onNavigateModule: (moduleKey: string) => void;
}

export const HRFinanceDashboard: React.FC<HRFinanceDashboardProps> = ({
  onNavigateModule,
}) => {
  const { employees = [], transactions = [] } = useERPData();
  const { factory } = useAuth();
  const currencySymbol = factory.currency || "₹";

  const totalIncome = transactions.filter((t) => t.type === "Income").reduce((a, t) => a + t.amount, 0);
  const totalExpense = transactions.filter((t) => t.type === "Expense").reduce((a, t) => a + t.amount, 0);
  const netProfit = totalIncome - totalExpense;

  const totalMonthlyPayroll = employees.reduce((a, e) => a + 160 * (e.hourlyRate ? e.hourlyRate * 20 : 350), 0);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-gradient-to-r from-emerald-950 via-slate-900 to-blue-950 p-6 text-white shadow-xl">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300 border border-emerald-500/30">
            <DollarSign className="h-3.5 w-3.5 text-emerald-400" />
            Human Resources & Financial Controller Dashboard
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight">Workforce & General Ledger</h1>
          <p className="text-xs text-emerald-100 mt-1">
            Plant payroll roll-ups, employee shift attendance, GST tax accounting & cash ledger.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigateModule("payroll")}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition shadow-md"
          >
            <UserCheck className="h-4 w-4" />
            Payroll Register
          </button>
          <button
            onClick={() => onNavigateModule("accounting")}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition shadow-md"
          >
            <DollarSign className="h-4 w-4" />
            General Ledger
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="Net Operational Profit"
          value={`${currencySymbol}${netProfit.toLocaleString()}`}
          change="+18.2% EBITDA"
          isPositive={true}
          icon={DollarSign}
          iconColor="text-emerald-500"
          subtitle={`Income: ${currencySymbol}${totalIncome.toLocaleString()}`}
        />

        <KpiCard
          title="Est. Monthly Payroll"
          value={`${currencySymbol}${totalMonthlyPayroll.toLocaleString()}`}
          change={`${employees.length} Staff On Payroll`}
          isPositive={true}
          icon={UserCheck}
          iconColor="text-blue-500"
          subtitle="Includes OT & Tax Withholding"
        />

        <KpiCard
          title="Total Plant Staff"
          value={employees.length}
          change="3 Shifts Active"
          isPositive={true}
          icon={Users}
          iconColor="text-purple-500"
          subtitle="Full-Time Workforce"
        />

        <KpiCard
          title="GST & Tax Liabilities"
          value={`${currencySymbol}1,48,200`}
          change="Due on 30th of month"
          isPositive={true}
          icon={FileText}
          iconColor="text-amber-500"
          subtitle="Government Tax Filings"
        />
      </div>

      {/* Financial Ledger & Employee Quick List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Recent Financial Transactions</h3>
            <button onClick={() => onNavigateModule("accounting")} className="text-xs text-blue-500 font-semibold hover:underline">
              View All Ledger
            </button>
          </div>

          <div className="space-y-2">
            {transactions.slice(0, 5).map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-xs"
              >
                <div className="flex items-center gap-2">
                  {t.type === "Income" ? (
                    <ArrowUpRight className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4 text-rose-500" />
                  )}
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">{t.description}</p>
                    <p className="text-[10px] text-slate-400">{t.account}</p>
                  </div>
                </div>

                <div className="text-right font-mono">
                  <p className={`font-bold ${t.type === "Income" ? "text-emerald-500" : "text-rose-500"}`}>
                    {t.type === "Income" ? `+$${t.amount.toLocaleString()}` : `-$${t.amount.toLocaleString()}`}
                  </p>
                  <p className="text-[10px] text-slate-400">{t.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Plant Staff Roster & Department Summary</h3>
            <button onClick={() => onNavigateModule("employees")} className="text-xs text-blue-500 font-semibold hover:underline">
              Directory
            </button>
          </div>

          <div className="space-y-2">
            {employees.slice(0, 5).map((e) => (
              <div
                key={e.id}
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-xs"
              >
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{e.name}</p>
                  <p className="text-[10px] text-slate-400">{e.designation} • {e.department}</p>
                </div>
                <div className="text-right">
                  <span className="font-bold text-blue-600 dark:text-blue-400">${e.hourlyRate}/hr</span>
                  <p className="text-[10px] text-slate-400">Shift A</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
