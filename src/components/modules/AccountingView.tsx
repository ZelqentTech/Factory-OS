import React from "react";
import { DollarSign, TrendingUp, TrendingDown, FileText, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useERPData } from "../../context/ERPDataContext";
import { useAuth } from "../../context/AuthContext";

export const AccountingView: React.FC = () => {
  const { transactions = [] } = useERPData();
  const { factory } = useAuth();
  const currencySymbol = factory.currency || "₹";

  const totalIncome = transactions.filter((t) => t.type === "Income").reduce((a, t) => a + t.amount, 0);
  const totalExpense = transactions.filter((t) => t.type === "Expense").reduce((a, t) => a + t.amount, 0);
  const netProfit = totalIncome - totalExpense;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Financial General Ledger & Cash Flow
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Income vs Expenses, Double-entry accounts, Tax GST liabilities & Profit Loss statement.
          </p>
        </div>
      </div>

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-50/40 dark:bg-emerald-950/20">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Total Plant Income</span>
          <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{currencySymbol}{totalIncome.toLocaleString()}</p>
        </div>

        <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-50/40 dark:bg-rose-950/20">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">Operating Expenses</span>
          <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{currencySymbol}{totalExpense.toLocaleString()}</p>
        </div>

        <div className="p-4 rounded-xl border border-blue-500/20 bg-blue-50/40 dark:bg-blue-950/20">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Net Operational Profit</span>
          <p className="text-xl font-extrabold text-blue-600 dark:text-blue-400 mt-1">{currencySymbol}{netProfit.toLocaleString()}</p>
        </div>
      </div>

      {/* Transaction Ledger Table */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs overflow-x-auto">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
          Double-Entry Accounting Ledger
        </h3>
        <div className="space-y-3 min-w-[320px]">
          {transactions.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-xs"
            >
              <div className="flex items-center gap-3">
                {t.type === "Income" ? (
                  <ArrowUpRight className="h-5 w-5 text-emerald-500 shrink-0" />
                ) : (
                  <ArrowDownRight className="h-5 w-5 text-rose-500 shrink-0" />
                )}
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{t.description}</p>
                  <p className="text-[10px] text-slate-400">Account: {t.account} | Ref: {t.referenceNumber}</p>
                </div>
              </div>

              <div className="text-right font-mono">
                <p className={`font-extrabold ${t.type === "Income" ? "text-emerald-500" : "text-rose-500"}`}>
                  {t.type === "Income" ? `+${currencySymbol}${t.amount.toLocaleString()}` : `-${currencySymbol}${t.amount.toLocaleString()}`}
                </p>
                <p className="text-[10px] text-slate-400">{t.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
